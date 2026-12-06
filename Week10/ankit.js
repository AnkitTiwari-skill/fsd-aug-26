// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <title>Student Dashboard</title>
// </head>

// <body>

//     <div id="my_box" style="display: none;">
//         Warning: Consume within 1 Day
//     </div>
//     <div class="container">
//         <button type="button" id="shohid" >Show Details</button>
//     </div>

// <script>
const box = document.getElementById("my_box");
const mybtn = document.getElementById("shohid");

shohid.addEventListener("click", () => {
  if (box.style.display === "none") {
    box.style.display = "block";
    mybtn.textContent = "Hide Details";
  } else {
    box.style.display = "none";
    mybtn.textContent = "show details";
  }
});
// </script>
// </body>
// </html>
