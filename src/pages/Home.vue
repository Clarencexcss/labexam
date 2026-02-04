<template> 
    <div class="card">
      <h2>Home</h2>
      <p>
        Welcome to the Student Information System.
        Use the navigation bar to view students.
      </p>
  
      <!-- School Contact Info -->
      <div class="contact-info">
        <h3>School Contact Information</h3>
        <p><strong>Address:</strong> 123 Mabini St., Manila, Philippines</p>
        <p><strong>Email:</strong> info@pinoyschool.edu.ph</p>
        <p><strong>Phone:</strong> +63 912 345 6789</p>
      </div>
  
      <!-- Map -->
      <div class="map-container">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.830650720207!2d120.9822538152872!3d14.59951228974232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c8f3a0b3e5d1%3A0xa0a5e9b1c6a1f0a0!2s123%20Mabini%20St%2C%20Manila%2C%20Philippines!5e0!3m2!1sen!2sph!4v1696550541234!5m2!1sen!2sph" 
          width="100%" 
          height="300" 
          style="border:0;" 
          allowfullscreen="" 
          loading="lazy" 
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </div>
  </template>
  
  <style scoped>
  .card {
    background: white;
    padding: 30px;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    max-width: 700px;
    margin: 40px auto;
    text-align: center;
    font-family: Arial, sans-serif;
  }
  .contact-info {
    margin-top: 20px;
    background-color: #f5f5f5;
    padding: 15px;
    border-radius: 6px;
    text-align: left;
  }
  .contact-info h3 {
    margin-bottom: 10px;
    color: #1976d2;
  }
  .contact-info p {
    margin: 5px 0;
  }
  .map-container {
    margin-top: 20px;
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }
  </style>
  