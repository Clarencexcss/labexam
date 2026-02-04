<template>
  <div>
    <h2 class="page-title">Students Directory</h2>

    <p v-if="loading" class="status">Loading students...</p>
    <p v-if="error" class="status error">{{ error }}</p>

    <div v-if="students.length" class="student-grid">
      <div v-for="student in students" :key="student.id" class="student-card">
        <h3>{{ student.name }}</h3>
        <p>{{ student.email }}</p>
        <router-link :to="`/students/${student.id}`" class="view-btn">
          View Profile
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return { students: [], loading: false, error: null }
  },
  mounted() { this.fetchStudents() },
  methods: {
    async fetchStudents() {
      this.loading = true
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!res.ok) throw new Error('Failed to fetch students')
        let data = await res.json()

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


        const filipinoNames = [
          'Juan Dela Cruz', 'Maria Santos', 'Pedro Reyes', 'Ana Lopez',
          'Carlo Mendoza', 'Liza Fernandez', 'Miguel Torres', 'Sofia Ramos',
          'Daniel Cruz', 'Paolo Navarro'
        ]

        // Replace names with Filipino names
        data = data.map((student, index) => ({
  ...student,
  name: filipinoNames[index] || student.name,
  email: filipinoEmails[index] || student.email
}))


        this.students = data
      } catch (err) { this.error = err.message }
      finally { this.loading = false }
    }
  }
}
</script>


<style scoped>
.page-title {
  font-size: 28px;
  margin-bottom: 20px;
  color: #1e293b;
}

.status {
  font-size: 16px;
  margin: 10px 0;
}

.status.error { color: red; }

.student-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}

.student-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.2s, box-shadow 0.2s;
}

.student-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
}

.student-card h3 {
  margin: 0 0 8px;
  font-size: 18px;
  color: #111827;
}

.student-card p {
  margin: 0 0 12px;
  font-size: 14px;
  color: #6b7280;
}

.view-btn {
  align-self: start;
  background: #2563eb;
  color: white;
  padding: 6px 14px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.2s;
}

.view-btn:hover { background: #1e40af; }
</style>
