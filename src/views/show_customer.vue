<script setup>
import { ref, onMounted } from 'vue'

// ======================== CUSTOMERS ========================
const customers = ref([])
const customerLoading = ref(true)
const deleting = ref(null)
const customerForm = ref({
  firstName: '',
  lastName: '',
  phone: '',
  username: ''
})

// ดึงข้อมูลลูกค้าจาก API
const fetchCustomers = async () => {
  try {
    const res = await fetch('http://localhost/Project-Vue-TleNaV2/php.api/show_customer.php')
    const data = await res.json()
    customers.value = data
  } catch (err) {
    console.error('Fetch error:', err)
    alert('ไม่สามารถโหลดข้อมูลลูกค้าได้ กรุณาตรวจสอบการเชื่อมต่อ API')
  } finally {
    customerLoading.value = false
  }
}

const addCustomer = () => {
  if (!customerForm.value.firstName || !customerForm.value.lastName) {
    alert('กรุณากรอกข้อมูลให้ครบ')
    return
  }

  const newId = customers.value.length + 1
  customers.value.push({ customer_id: newId, ...customerForm.value })

  customerForm.value = {
    firstName: '',
    lastName: '',
    phone: '',
    username: ''
  }
}

const deleteCustomer = async (customerId) => {
  if (!confirm('คุณต้องการลบลูกค้านี้หรือไม่?')) {
    return
  }
  
  deleting.value = customerId
  try {
    const res = await fetch('http://localhost/Project-Vue-TleNaV2/php.api/delete_customer.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customer_id: customerId })
    })
    
    const result = await res.json()
    if (result.success) {
      alert('ลบลูกค้าสำเร็จ!')
      fetchCustomers() // โหลดตารางใหม่
    } else {
      alert('ลบลูกค้าไม่สำเร็จ: ' + result.message)
    }
  } catch (err) {
    alert('ลบลูกค้าไม่สำเร็จ ตรวจสอบการเชื่อมต่อ API')
  } finally {
    deleting.value = null
  }
}

onMounted(fetchCustomers)
</script>

<template>
  <div class="container mt-5">
    <h2 class="fw-bold mb-4">👥 Customer Management</h2>

    <div class="card p-4 mb-4 shadow-sm">
      <h5 class="mb-3">Add Customer</h5>
      <div class="row g-3">
        <div class="col-md-3">
          <input v-model="customerForm.firstName" class="form-control" placeholder="ชื่อ">
        </div>
        <div class="col-md-3">
          <input v-model="customerForm.lastName" class="form-control" placeholder="นามสกุล">
        </div>
        <div class="col-md-3">
          <input v-model="customerForm.phone" class="form-control" placeholder="เบอร์โทร">
        </div>
        <div class="col-md-3">
          <input v-model="customerForm.username" class="form-control" placeholder="Username">
        </div>
        <div class="col-md-12 text-end">
          <button class="btn btn-success" @click="addCustomer">
            Add Customer
          </button>
        </div>
      </div>
    </div>

    <div v-if="customerLoading" class="text-center my-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <div v-else-if="customers.length === 0" class="text-center my-5">
      <div class="alert alert-warning">
        <h5>ไม่พบข้อมูลลูกค้า</h5>
        <p>ไม่สามารถโหลดข้อมูลลูกค้าได้ กรุณาตรวจสอบการเชื่อมต่อฐานข้อมูล</p>
      </div>
    </div>

    <div v-else class="table-responsive">
      <table class="table table-hover table-bordered shadow-sm">
        <thead class="table-dark">
          <tr>
            <th>#</th>
            <th>ชื่อ</th>
            <th>นามสกุล</th>
            <th>เบอร์โทร</th>
            <th>Username</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in customers" :key="item.customer_id">
            <td>{{ index + 1 }}</td>
            <td>{{ item.firstName }}</td> 
            <td>{{ item.lastName }}</td>
            <td>{{ item.phone }}</td>
            <td>{{ item.username }}</td>
            <td>
              <button 
                class="btn btn-danger btn-sm" 
                @click="deleteCustomer(item.customer_id)"
                :disabled="deleting === item.customer_id">
                <i class="fas fa-trash"></i> {{ deleting === item.customer_id ? 'กำลังลบ...' : 'ลบ' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>