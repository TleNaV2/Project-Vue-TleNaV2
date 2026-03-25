<template>
  <div class="container mt-5">
    <h2 class="fw-bold mb-4">👔 Employee Management</h2>

    <div class="card p-4 mb-4 shadow-sm border-0 bg-light">
      <h5 class="mb-3">เพิ่มพนักงานใหม่</h5>
      <div class="row g-3">
        <div class="col-md-2">
          <input v-model="form.emp_id" class="form-control" placeholder="รหัสพนักงาน (เช่น EMP005)">
        </div>
        <div class="col-md-3">
          <input v-model="form.full_name" class="form-control" placeholder="ชื่อ-นามสกุล">
        </div>
        <div class="col-md-3">
          <select v-model="form.department" class="form-select">
            <option value="">เลือกแผนก</option>
            <option value="IT">IT</option>
            <option value="บัญชี">บัญชี</option>
            <option value="การตลาด">การตลาด</option>
            <option value="ทรัพยากรบุคคล">ทรัพยากรบุคคล</option>
          </select>
        </div>
        <div class="col-md-2">
          <input v-model="form.salary" type="number" class="form-control" placeholder="เงินเดือน">
        </div>
        <div class="col-md-2">
          <button class="btn btn-success w-100" @click="addEmployee" :disabled="adding">
            {{ adding ? 'กำลังบันทึก...' : 'เพิ่มพนักงาน' }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <div v-else class="table-responsive">
      <table class="table table-hover table-bordered shadow-sm">
        <thead class="table-dark">
          <tr>
            <th>ID</th>
            <th>ชื่อ-นามสกุล</th>
            <th>แผนก</th>
            <th>เงินเดือน</th>
            <th>สถานะ</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="emp in employees" :key="emp.emp_id">
            <td>{{ emp.emp_id }}</td>
            <td>{{ emp.full_name }}</td>
            <td>{{ emp.department }}</td>
            <td>{{ Number(emp.salary).toLocaleString() }} ฿</td>
            <td>
              <span :class="emp.active == 1 ? 'badge bg-success' : 'badge bg-danger'">
                {{ emp.active == 1 ? 'Active' : 'Inactive' }}
              </span>
            </td>
            <td>
              <button 
                class="btn btn-danger btn-sm" 
                @click="deleteEmployee(emp.emp_id)"
                :disabled="deleting === emp.emp_id">
                <i class="fas fa-trash"></i> {{ deleting === emp.emp_id ? 'กำลังลบ...' : 'ลบ' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const employees = ref([])
const loading = ref(true)
const adding = ref(false)
const deleting = ref(null)
const form = ref({ emp_id: '', full_name: '', department: '', salary: '' })

// 1. ฟังก์ชันดึงข้อมูล (Read)
const fetchEmployees = async () => {
  try {
    const res = await fetch('http://localhost/Project-Vue-TleNaV2/php.api/get_employees.php')
    const data = await res.json()
    employees.value = data
  } catch (err) {
    console.error('Fetch error:', err)
  } finally {
    loading.value = false
  }
}

// 2. ฟังก์ชันเพิ่มข้อมูล (Create)
const addEmployee = async () => {
  if (!form.value.emp_id || !form.value.full_name) {
    alert('กรุณากรอกรหัสและชื่อพนักงาน')
    return
  }
  
  adding.value = true
  try {
    const res = await fetch('http://localhost/Project-Vue-TleNaV2/php.api/add_employee.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value)
    })
    
    const result = await res.json()
    if (result.success) {
      alert('บันทึกสำเร็จ!')
      fetchEmployees() // โหลดตารางใหม่
      form.value = { emp_id: '', full_name: '', department: '', salary: '' } // ล้างฟอร์ม
    }
  } catch (err) {
    alert('บันทึกไม่สำเร็จ ตรวจสอบการเชื่อมต่อ API')
  } finally {
    adding.value = false
  }
}

// 3. ฟังก์ชันลบข้อมูล (Delete)
const deleteEmployee = async (empId) => {
  if (!confirm('คุณต้องการลบพนักงานนี้หรือไม่?')) {
    return
  }
  
  deleting.value = empId
  try {
    const res = await fetch('http://localhost/Project-Vue-TleNaV2/php.api/delete_employee.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ emp_id: empId })
    })
    
    const result = await res.json()
    if (result.success) {
      alert('ลบพนักงานสำเร็จ!')
      fetchEmployees() // โหลดตารางใหม่
    } else {
      alert('ลบพนักงานไม่สำเร็จ: ' + result.message)
    }
  } catch (err) {
    alert('ลบพนักงานไม่สำเร็จ ตรวจสอบการเชื่อมต่อ API')
  } finally {
    deleting.value = null
  }
}

onMounted(fetchEmployees)
</script>