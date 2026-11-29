const atv = JSON.parse(localStorage.getItem("dataJSON")) || [];

const formAtv = document.querySelector("#formAtv");
formAtv.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Evento submit executado!");
    createAtv();
});

const formInvalid = document.querySelector("#formInvalid");

function createAtv(){
    console.log("createAtv executada!");
    const formInputs = formAtv.querySelectorAll("input, select, textarea");

    const title = formAtv.querySelector("#title").value.trim();
    const subject = formAtv.querySelector("#subject").value;
    const date = formAtv.querySelector("#date").value.trim();
    const priority = formAtv.querySelector("#priority").value;
    const about = formAtv.querySelector("#about").value.trim();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadline = new Date(`${date}T00:00:00`)

    if(deadline < today){
        formInvalid.classList.remove("hidden");
        return;
    };

    const data = {
        id: crypto.randomUUID(),
        createDate: new Date().toISOString(),
        title: title,
        subject: subject,
        date: date,
        priority: priority,
        about: about
    };

    atv.push(data);
    localStorage.setItem("dataJSON", JSON.stringify(atv));

    console.log("Dados salvos:", localStorage.getItem("dataJSON"));

    formInputs.forEach(element => {
        element.value = ""
    });

    showAtv(atv)
};
    
const divAtv = document.querySelector("#showAtv");

function showAtv(atv){
    console.log("showAtv recebeu:", atv);
    divAtv.innerHTML = ""
    atv.forEach(data => {
        const cardShow = document.createElement("div");
            const upperDiv = document.createElement("div");
                const titleShow = document.createElement("h2") ;
                    titleShow.textContent = data.title
                const priorityShow = document.createElement("h2");
                    priorityShow.textContent = data.priority;
            upperDiv.append(titleShow, priorityShow);
            upperDiv.classList.add("upperDiv");

            const midDiv = document.createElement("div");
                const dateShow = document.createElement("h3");
                    dateShow.textContent = data.date;
                const subjectShow = document.createElement("h3");
                    subjectShow.textContent = data.subject;
            midDiv.append(dateShow, subjectShow);
            midDiv.classList.add("midDiv");

            const sideDiv = document.createElement("div");
                const aboutShow = document.createElement("p");
                    aboutShow.textContent = data.about;
            sideDiv.append(aboutShow)
            sideDiv.classList.add("sideDiv")
        cardShow.append(upperDiv, midDiv, sideDiv);
        cardShow.classList.add("card")
        
        divAtv.append(cardShow); 
    });
};

function hideFormInvalid(){
    formInvalid.classList.add("hidden");
}

showAtv(atv)