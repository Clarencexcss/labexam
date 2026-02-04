<template>
    <div class="profile-card" v-if="student && !loading">
      <div class="profile-header">
        <h2>{{ student.name }}</h2>
        <span class="student-id">ID: {{ student.id }}</span>
      </div>
  
      <div class="profile-info">
        <p><strong>Email:</strong> {{ student.email }}</p>
        <p><strong>Address:</strong> {{ student.address }}</p>
        <p><strong>Contact:</strong> {{ student.contact }}</p>
      </div>
  
      <router-link to="/students" class="back-link">
        ← Back to Students
      </router-link>
    </div>
  
    <p v-if="loading" class="status">Loading student details...</p>
    <p v-if="error" class="status error">{{ error }}</p>
  </template>
  
  <script>
  export default {
    props: ['id'],
    data() {
      return {
        student: null,
        loading: false,
        error: null
      }
    },
    mounted() {
      this.fetchStudent()
    },
    methods: {
      async fetchStudent() {
        this.loading = true
        try {
          const res = await fetch(`https://jsonplaceholder.typicode.com/users/${this.id}`)
          if (!res.ok) throw new Error('Student not found')
          const data = await res.json()
  
          // ✅ Define the arrays INSIDE the method
          const filipinoNames = [
            'Juan Dela Cruz', 'Maria Santos', 'Pedro Reyes', 'Ana Lopez',
            'Carlo Mendoza', 'Liza Fernandez', 'Miguel Torres', 'Sofia Ramos',
            'Daniel Cruz', 'Paolo Navarro'
          ]
  
          const filipinoEmails = [
            'juan.delacruz@gmail.com',
            'maria.santos@gmail.com',
            'pedro.reyes@gmail.com',
            'ana.lopez@gmail.com',
            'carlo.mendoza@gmail.com',
            'liza.fernandez@gmail.com',
            'miguel.torres@gmail.com',
            'sofia.ramos@gmail.com',
            'daniel.cruz@gmail.com',
            'paolo.navarro@gmail.com'
          ]
  
          const addresses = [
            'Manila, Philippines','Cebu City','Davao City','Baguio City','Iloilo City',
            'Bacolod City','Cagayan de Oro','Laguna','Batangas','Quezon City'
          ]
  
          const contacts = [
            '+63 917 123 4567', '+63 918 234 5678', '+63 919 345 6789',
            '+63 920 456 7890', '+63 921 567 8901', '+63 922 678 9012',
            '+63 923 789 0123', '+63 924 890 1234', '+63 925 901 2345', '+63 926 012 3456'
          ]
  
          // Map the student ID to arrays
          const index = data.id - 1
  
          this.student = {
            id: data.id,
            name: filipinoNames[index] || data.name,
            email: filipinoEmails[index] || data.email,
            address: addresses[index] || 'Philippines',
            contact: contacts[index] || '+63 900 000 0000'
          }
        } catch (err) {
          this.error = err.message
        } finally {
          this.loading = false
        }
      }
    }
  }
  </script>
  
  <style scoped>
  .profile-card {
    background: white;
    max-width: 500px;
    margin: 40px auto;
    padding: 30px 25px;
    border-radius: 12px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.08);
    animation: fadeIn 0.5s ease;
  }
  
  .profile-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }
  
  .profile-header h2 {
    margin: 0;
    font-size: 22px;
    color: #1f2937;
  }
  
  .student-id {
    font-size: 14px;
    color: #6b7280;
  }
  
  .profile-info p {
    margin: 10px 0;
    font-size: 15px;
    color: #374151;
  }
  
  .back-link {
    display: inline-block;
    margin-top: 25px;
    color: #2563eb;
    text-decoration: none;
    font-weight: 500;
  }
  
  .back-link:hover { color: #1e40af; }
  
  .status { font-size: 16px; color: #6b7280; }
  .status.error { color: red; }
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  </style>
  