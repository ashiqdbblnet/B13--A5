const api = "https://phi-lab-server.vercel.app/api/v1/lab/issues"

async function loadIssues(){

showLoading()

const res = await fetch(api)
const data = await res.json()

displayIssues(data.data)

}

async function loadOpenIssues(){

showLoading()

const res = await fetch(api)
const data = await res.json()

const openIssues = data.data.filter(issue => issue.status === "open")

displayIssues(openIssues)

}

async function loadClosedIssues(){

showLoading()

const res = await fetch(api)
const data = await res.json()

const closedIssues = data.data.filter(issue => issue.status === "closed")

displayIssues(closedIssues)

}

function displayIssues(issues){

const container = document.getElementById("issuesContainer")

container.innerHTML=""

issues.forEach(issue=>{

const card = document.createElement("div")

card.classList.add("card")

if(issue.status === "open"){
card.style.borderTop="6px solid green"
}else{
card.style.borderTop="6px solid purple"
}

card.innerHTML=`

<h3>${issue.title}</h3>

<p>${issue.description}</p>

<p><b>Status:</b> ${issue.status}</p>

<p><b>Author:</b> ${issue.author}</p>

<p><b>Priority:</b> ${issue.priority}</p>

<p><b>Label:</b> ${issue.label}</p>

<p>${issue.createdAt}</p>

`

card.onclick=()=>showModal(issue.id)

container.appendChild(card)

})

}

async function showModal(id){

const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`)

const data = await res.json()

const issue = data.data

const modal = document.getElementById("modal")

modal.classList.remove("hidden")

modal.innerHTML=`

<h2>${issue.title}</h2>

<p>${issue.description}</p>

<p>Status: ${issue.status}</p>

<p>Author: ${issue.author}</p>

<p>Priority: ${issue.priority}</p>

<p>Label: ${issue.label}</p>

<p>${issue.createdAt}</p>

<button onclick="closeModal()">Close</button>

`

}

function closeModal(){

document.getElementById("modal").classList.add("hidden")

}

async function searchIssue(){

const text = document.getElementById("searchInput").value

const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`)

const data = await res.json()

displayIssues(data.data)

}

function showLoading(){

document.getElementById("issuesContainer").innerHTML="Loading..."

}