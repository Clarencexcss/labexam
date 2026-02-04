<template>
  <div class="student-card">
    <div class="student-header">
      <h3>{{ name }}</h3>
      <span class="badge">Year {{ year }}</span>
    </div>

    <p class="course">{{ course }}</p>

    <button @click="toggleDetails">
      {{ showDetails ? 'Hide Details' : 'View Details' }}
    </button>

    <div v-if="showDetails" class="details">
      <p>Status: Active</p>
      <p>Enrollment: Regular</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    name: String,
    course: String,
    year: Number
  },
  data() {
    return {
      showDetails: false
    }
  },
  methods: {
    toggleDetails() {
      this.showDetails = !this.showDetails
    }
  }
}
</script>

<style scoped>
.student-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 15px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
}

.student-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.badge {
  background: #e0f2fe;
  color: #0369a1;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
}

.course {
  color: #475569;
  margin: 8px 0 15px;
}

button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background: #1d4ed8;
}

.details {
  margin-top: 12px;
  background: #f8fafc;
  padding: 10px;
  border-radius: 5px;
  font-size: 14px;
}
</style>
