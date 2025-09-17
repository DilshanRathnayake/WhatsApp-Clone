
    // ---------------------------------------------------
    // responsive navigation bar

      function toggleMenu() {
      document.getElementById("navList").classList.toggle("show");
    }
      document.addEventListener("click", function (e) {
    const navList = document.getElementById("navList");
    const menuIcon = document.querySelector(".menu-icon");

    if (
      navList.classList.contains("show") &&
      !navList.contains(e.target) &&
      !menuIcon.contains(e.target)
    ) {
      navList.classList.remove("show");
    }
  });




// ------------------------------------------------------------



function openChat(name, message) {
  document.getElementById("chatList").style.display = "none";
  document.getElementById("chatWindow").style.display = "flex";
  document.getElementById("chatHeader").textContent = name;
  document.getElementById("chatBody").innerHTML = `
    <p><strong>name:</strong>{message}</p>
    <p><strong>You:</strong> Got it!</p>
  `;
}

function goBack() {
  document.getElementById("chatWindow").style.display = "none";
  document.getElementById("chatList").style.display = "block";
}
//   -------------------------------------------------------


function addItem() {
  const ul = document.getElementById("filterList");
  const newItemText = prompt("Enter new tab name:");
  if (!newItemText) return;

  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = "#";
  a.textContent = newItemText;
  li.appendChild(a);
  ul.insertBefore(li, ul.querySelector(".add-btn"));

  // Save to localStorage
  let items = JSON.parse(localStorage.getItem("customTabs")) || [];
  items.push(newItemText);
 localStorage.setItem("customTabs", JSON.stringify(items));
}

document.addEventListener("DOMContentLoaded", function () {
  const ul = document.getElementById("filterList");
  let items = JSON.parse(localStorage.getItem("customTabs")) || [];

  items.forEach(text => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = text;
    li.appendChild(a);

    const addBtn = ul.querySelector(".add-btn");
    if (addBtn) {
      ul.insertBefore(li, addBtn);
    } else {
      ul.appendChild(li);
 }
  });
});


// ------------------------------------------------------------------

function openChat(name, message) {
  document.getElementById("chatList").style.display = "none";
  document.getElementById("footer").style.display = "none";
  document.getElementById("chatWindow").style.display = "flex";
  document.getElementById("navBar").style.display = "none";
  document.getElementById("chatHeader").textContent = name;

  const chatBody = document.getElementById("chatBody");
  chatBody.innerHTML = "";
if (!message || message.trim() === "") {
    const placeholder = document.createElement("div");
    placeholder.className = "placeholder";
    placeholder.innerText = "Messages are end-to-end encrypted.";
    chatBody.appendChild(placeholder);
  } else {
    const received = document.createElement("div");
    received.className = "received-message";
    received.innerText = message;
    chatBody.appendChild(received);
  }
}





function goBack() {
  document.getElementById("chatWindow").style.display = "none";
  document.getElementById("chatList").style.display = "block";
  document.getElementById("footer").style.display = "block";

  document.getElementById("navBar").style.display = "flex"; // Show nav back
}
function toggleMenu1() {
  const menu = document.getElementById('navList1');
  menu.classList.toggle('show');
}


// --------------------------------------------------------------

function sendMessage() {
  const input = document.getElementById("messageInput");
  const message = input.value.trim();
  if (message) {
    const chatBody = document.getElementById("chatBody");
    const messageDiv = document.createElement("div");
    messageDiv.textContent = message;
    messageDiv.style.margin = "10px 0";
    chatBody.appendChild(messageDiv);

    input.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
  }
}



// ---------------------------------------------------------


function showAddContact() {
  document.getElementById("add-contact-modal").style.display = "block";
}



document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("add-contact-form");
  if (form) {
    form.addEventListener("submit", function(event) {
      event.preventDefault();

  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;




  
  
  // Add the new contact to local storage
  var contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  contacts.push({name: name, phone: phone });
  localStorage.setItem("contacts", JSON.stringify(contacts));

  // Add the new contact to the chat list
  var chatList = document.getElementById("chatList");
  var newChatItem = document.createElement("div");
  newChatItem.classList.add("chat-item");

  

  newChatItem.innerHTML = `
    <img src="images/user_10976510.png" class="avatar">
    <div class="chat-info">
      <p>${name}</p>
      <h4>${phone}</h4>
      <p >Hello!</p>
    </div>
    <span class="time">Now</span>

  `;
  newChatItem.onclick = function() {
    openChat(name,phone);
  };
  chatList.appendChild(newChatItem);
  
// Close the modal
  document.getElementById("add-contact-modal").style.display = "none";
  
  // Open the chat window with the new contact
  openChat(name,phone);
});
}
});



// Load contacts from local storage on page load
document.addEventListener("DOMContentLoaded", function() {
  var contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  var chatList = document.getElementById("chatList");
  if (!chatList) return;  // exit if chatList not found

  contacts.forEach(function(contact) {
    var newChatItem = document.createElement("div");
    newChatItem.classList.add("chat-item");

    newChatItem.innerHTML = `
      <img src="images/user_10976510.png" class="avatar" style="width:60px; height:60px;">
      <div class="chat-info">
        <p>${contact.name}</p>
        <p style="font-size:16px; margin-left:10px; opacity:0.7;">Hello!</p>
      </div>
      <span class="time" style="margin-right:10px">Now</span>
    `;
 newChatItem.onclick = function() {
      openChat(contact.name,contact);
    };
    chatList.appendChild(newChatItem);
  });
});


function openChat(name,phone) {
  // localStorage.setItem("currentPhone");
  document.getElementById("chatHeader").innerHTML = name;
  document.getElementById("chatList").style.display = "none";
  document.getElementById("navBar").style.display = "none";
  document.getElementById("footer").style.display = "none";

  document.getElementById("chatWindow").style.display = "block";
 // Load messages for the current contact
  var messages = JSON.parse(localStorage.getItem("messages_" + name)) || [];
  var chatBody = document.getElementById("chatBody");
  chatBody.innerHTML = '';
  messages.forEach(function(message) {
    var messageElement = document.createElement("div");
    messageElement.innerHTML = `
      <p>${message}</p>
    `;
    chatBody.appendChild(messageElement);
  });
}

function goBack() {
document.getElementById("chatList").style.display = "block";
document.getElementById("navBar").style.display = "flex";
  document.getElementById("footer").style.display = "block";

document.getElementById("chatWindow").style.display = "none";
}

function sendMessage() {
  var message = document.getElementById("messageInput").value;
  var name = document.getElementById("chatHeader").innerHTML;
  
  // Store the message in local storage
  var messages = JSON.parse(localStorage.getItem("messages_" + name)) || [];
  messages.push(message);
  localStorage.setItem("messages_" + name, JSON.stringify(messages));
// Append the message to the chat body
  var chatBody = document.getElementById("chatBody");
  var messageElement = document.createElement("div");
  messageElement.innerHTML = `
    <p>${message}</p>
  `;
  chatBody.appendChild(messageElement);
  document.getElementById("messageInput").value ='';
}


// --------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop();
  
  document.querySelectorAll(".footer-link").forEach(link => {
       const href = link.getAttribute("href");
    if (href === currentPage) {
      const img = link.querySelector(".image");
      if (img) img.classList.add("active");
    }

  });
});



// --------------------------------------------------
//Attachment icon


document.getElementById("attachIcon").addEventListener("click", function () {
  document.getElementById("fileInput").click();
});

document.getElementById("fileInput").addEventListener("change", function (e) {
  const files = e.target.files;
  console.log("Selected files:", files); // You can preview or upload them here
});


//Camera icon

document.getElementById("cameraIcon").addEventListener("click", function(){
  document.getElementById("cameraInput").click();
});

//Gallery icon

document.getElementById("galleryIcon").addEventListener("click", function(){
  document.getElementById("galleryInput").click();
});


//call icon
document.getElementById("callIcon").addEventListener("click", function () {
  const phone = localStorage.getItem("currentPhone");
  if (phone) {
    window.location.href = `tel:${phone}`;
  } else {
    alert("No number available for call.");
  }
});


//Search icon


document.getElementById("searchIcon").addEventListener("click", function(){
  // document.getElementsById("icons").style.display = "none";
  const input = document.getElementById("searchInput");
  input.style.display = input.style.display === "none" ? "block" : "none";
  if(input.style.display === "block"){
    input.focus();
  }
})


//-------------------------------------------------------------

  // function showProfile() {
  //   document.getElementById("profileModal").classList.add("show");
  //   }

  //   function hideProfile() {
  //     document.getElementById("profileModal").classList.remove("show");
  //   }

  //   function backgroundClick(e) {
  //     if (e.target.id === "profileModal") {
  //       hideProfile();
  //     }
  //   }

  function showProfile(){
    document.getElementById("profileModal").style.display = "flex";
  }

  function hideProfile(){
    document.getElementById("profileModal").style.add("show");
  }

  // --------------------------------------------------------------

  function openChatFollow(name,message){
    document.getElementById("chatFollowList").style.display = "none";
    document.getElementById("footer").style.display = "none";
    document.getElementById("chat-follow").style.display = "flex";
    document.getElementById("navBar").style.display = "none";
    


    const chatFollowbody = document.getElementById("chatFollowBody");
    chatFollowbody.innerHTML = "";

    if(!message || message.trim() === ""){
      const placeholders = document.createElement("div");
      placeholders.className = "placeholder";
      placeholders.innerText = "Messages are end-to-end encrypted.";
      chatBody.appendChild(placeholders);
    } else{
      const receiveds = document.createElement("div");
      receiveds.className = "received-message";
      receiveds.innerText = message;
      chatBody.appendChild(receiveds);

    }
  }

  function goBack() {
  document.getElementById("chat-follow").style.display = "none";
  document.getElementById("follow-section").style.display = "block";
  document.getElementById("follow-section2").style.display = "block";
  document.getElementById("footer").style.display = "block";

  document.getElementById("navBar").style.display = "flex"; // Show nav back
}