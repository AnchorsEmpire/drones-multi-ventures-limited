function enroll(courseName) {
  const email = "info@safetyinstitute.com"; // replace with your email
  const subject = `Enrollment Request: ${courseName}`;
  const body = `Hello Safety Institute,%0D%0A%0D%0AI would like to enroll in the course: ${courseName}.%0D%0A%0D%0AThank you.`;
  
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;