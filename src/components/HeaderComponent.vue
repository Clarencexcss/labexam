<template>
  <header class="header">
    <div class="logo">Student Info App</div>
    <nav>
      <router-link to="/" active-class="active">Home</router-link>
      <router-link to="/students" active-class="active">Students</router-link>
    </nav>
  </header>
</template>

<style scoped>
.header {
  background-color: #1e293b;
  padding: 15px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo {
  font-size: 22px;
  font-weight: 700;
}

nav a {
  color: #cbd5f5;
  margin-left: 25px;
  text-decoration: none;
  font-weight: 500;
  position: relative;
  transition: color 0.2s;
}

nav a:hover {
  color: #38bdf8;
}

nav a.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #38bdf8;
  border-radius: 2px;
}
</style>
