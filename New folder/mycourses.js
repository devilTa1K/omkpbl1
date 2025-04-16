function loadMyCourses() {
  const myCoursesContainer = document.getElementById("my-courses");
  let cart = JSON.parse(localStorage.getItem("purchased")) || [];

  if (cart.length === 0) {
    myCoursesContainer.innerHTML = "<p>You haven't purchased any courses yet.</p>";
    return;
  }

  cart.forEach(course => {
    let video = getPreviewVideo(course.course);

    myCoursesContainer.innerHTML += `
      <div class="course-card">
        <h3>${course.course}</h3>
        <p>Access your course anytime.</p>
        <iframe width="100%" height="200" src="${video}" frameborder="0" allowfullscreen></iframe>
        <br/>
        <button onclick="generateCertificate('${course.course}')">🎖 Generate Certificate</button>
      </div>
    `;
  });
}

function getPreviewVideo(courseName) {
  switch (courseName) {
    case "Java Masterclass": return "https://www.youtube.com/embed/grEKMHGYyns";
    case "HTML Hero": return "https://www.youtube.com/embed/pQN-pnXPaVg";
    case "Python Pro": return "https://www.youtube.com/embed/kqtD5dpn9C8";
    case "JavaScript Legend": return "https://www.youtube.com/embed/hdI2bqOjy3c";
    default: return "";
  }
}

function generateCertificate(courseName) {
  alert("🎓 Certificate for " + courseName + " will be generated soon! (Coming up next...)");
}

window.onload = loadMyCourses;
