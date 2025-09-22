const nameS = document.getElementsByClassName("name");
const idS = document.getElementById("id");
const avatarI = document.getElementById("avatar");
const descS = document.getElementById("desc");
const createdS = document.getElementById("created");
const bannedS = document.getElementById("banned");
const corsProxy = "https://cors-anywhere.herokuapp.com/";
const date = new Date();

let day = date.getDate();
let month = date.getMonth() + 1;
let year = date.getFullYear();

var id = `${month}${day}${year}`;

async function getUserData(id) {
  try {
    const response = await fetch(corsProxy + `https://users.roblox.com/v1/users/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    // Update elements with the fetched data
    for (let i = 0; i < nameS.length; i++) {
      nameS[i].innerHTML = data.name;
    }
    descS.innerHTML = data.description || "No description available";
    createdS.innerHTML = new Date(data.created).toLocaleDateString();
    bannedS.innerHTML = data.isBanned ? "Banned" : "Not Banned";

    return data.name;
  } catch (error) {
    console.error("Error fetching user data:", error);
  }
}

idS.innerHTML = id;
getUserData(id);

fetch(corsProxy + `https://thumbnails.roblox.com/v1/users/avatar?userIds=${id}&size=250x250&format=Png&isCircular=false`)
  .then(response => response.json())
  .then(data => {
    if (data.data && data.data.length > 0) {
      avatarI.src = data.data[0].imageUrl; // Set the avatar image URL
    } else {
      console.error("No avatar data found");
    }
  })
  .catch(error => console.error("Error fetching avatar:", error));
