// 1. Khởi tạo dữ liệu và biến toàn cục
let employees = [];
let isEditMode = false;
let editId = null;

// DOM Elements
const employeeForm = document.getElementById('employee-form');
const employeeList = document.getElementById('employee-list');
const totalEmployeesSpan = document.getElementById('total-employees');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const errorMessage = document.getElementById('error-message');

// Các input fields
const nameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const dobInput = document.getElementById('dob');

// 2. Hàm Format ngày sinh (YYYY-MM-DD -> DD/MM/YYYY)
const formatDate = (dateString) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
};

// 3. Hàm Render danh sách ra Table
const renderEmployees = () => {
    employeeList.innerHTML = "";
    
    employees.forEach((emp) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.email}</td>
            <td>${formatDate(emp.dob)}</td>
            <td>
                <button class="btn-edit" onclick="prepareEdit(${emp.id})">Sửa</button>
                <button class="btn-delete" onclick="deleteEmployee(${emp.id})">Xóa</button>
            </td>
        `;
        employeeList.appendChild(row);
    });

    // Cập nhật thống kê
    totalEmployeesSpan.innerText = employees.length;
};

// 4. Hàm Validation
const validateForm = (name, email, dob) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!name.trim() || !email.trim() || !dob) {
        errorMessage.innerText = "Vui lòng điền đầy đủ thông tin!";
        return false;
    }
    if (!emailRegex.test(email)) {
        errorMessage.innerText = "Email không hợp lệ!";
        return false;
    }
    
    errorMessage.innerText = "";
    return true;
};

// 5. Xử lý Sự kiện Submit Form (Thêm hoặc Cập nhật)
employeeForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value;
    const email = emailInput.value;
    const dob = dobInput.value;

    if (!validateForm(name, email, dob)) return;

    if (isEditMode) {
        // Cập nhật nhân viên cũ
        const index = employees.findIndex(emp => emp.id === editId);
        if (index !== -1) {
            employees[index] = { ...employees[index], name, email, dob };
        }
        resetForm();
    } else {
        // Thêm nhân viên mới
        const newEmployee = {
            id: employees.length > 0 ? employees[employees.length - 1].id + 1 : 1,
            name,
            email,
            dob
        };
        employees.push(newEmployee);
        employeeForm.reset();
    }

    renderEmployees();
});

// 6. Hàm chuẩn bị sửa (Fill data vào form)
window.prepareEdit = (id) => {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    // Chuyển sang chế độ Edit
    isEditMode = true;
    editId = id;

    // Đổ dữ liệu vào form
    nameInput.value = emp.name;
    emailInput.value = emp.email;
    dobInput.value = emp.dob;

    // Thay đổi UI
    formTitle.innerText = "Chỉnh Sửa Nhân Viên";
    submitBtn.innerText = "Lưu Thay Đổi";
    cancelBtn.style.display = "inline-block";

    // Cuộn lên đầu trang (theo SRS)
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 7. Hàm Xóa nhân viên
window.deleteEmployee = (id) => {
    const emp = employees.find(e => e.id === id);
    if (confirm(`Bạn có chắc chắn muốn xóa nhân viên ${emp.name}?`)) {
        employees = employees.filter(e => e.id !== id);
        
        // Nếu đang sửa chính nhân viên bị xóa thì reset form
        if (isEditMode && editId === id) resetForm();
        
        renderEmployees();
    }
};

// 8. Hàm Reset Form (Hủy sửa)
const resetForm = () => {
    isEditMode = false;
    editId = null;
    employeeForm.reset();
    formTitle.innerText = "Thêm Nhân Viên Mới";
    submitBtn.innerText = "Thêm Nhân Viên";
    cancelBtn.style.display = "none";
    errorMessage.innerText = "";
};

cancelBtn.addEventListener('click', resetForm);