


// let nome = 'Paolo';
// let eta = 30;
// let email = 'paolo@email.it';

// const studentB = {
//  nome,
//  eta,
//  email,
// };


// function aggiungiProprieta(oggetto, chiave, valore){
//   oggetto = {
//     [chiave] : valore,
//   }
//   return oggetto;
// }

// console.log(aggiungiProprieta({}, "nome" , "Gina"));


	
// const student = {
//  name: 'Paolo',
//  age: 30,
//  email: 'paolo@email.it'	
// };
	
// // # const name = student.name;
// // $ const email = student.email;

// // ^ Crea tre const => name, email ed age, e assegna loro student.name, student.email, student.age
// const {name, email, age} = student;
	
// console.log(name, email, age);
	
// //Otteniamo: Paolo, paolo@email.it
	
// function mostraStudente(studentObj){
//   const name = studentObj.name;
//   const email = studentObj.email;
//   const age = studentObj.age;
//   return `${name} con email ${email}, ed eta' ${age}`;
// } 

// function mostraStudenteDe(studentObj){
//   // ^ prendo e assegno studentObj.name ad una nuova const name
//   // ^ prendo e assegno studentObj.email ad una nuova const email
//   // ^ prendo e assegno studentObj.age ad una nuova const age
//   const {name, email, age} = studentObj;

//   return `${name} con email ${email}, ed eta' ${age}`;
// }

// function mostraNomeStudenteDe(studentObj){
//   const { name } = studentObj;

//   return `${name}`;
// }

// stampaCose(1,2, "ciao", "hellyeah");
// stampaTutto(1,2, "ciao", "hellyeah");

// function stampaCose(elementoUno, elementoDue, ...argomenti){
//   console.log(argomenti); 
// }




// // & operatore rest => prendi tutti i valori inseriti come parametri e inseriscili in un array chiamato addendi
// function somma(...addendi){
//   let somma = 0;

//   for (let index = 0; index < addendi.length; index++) {
//     if (Number.isNaN(addendi[index]) !== true){
//       const numeroCorrente = Number.parseInt(addendi[index], 10);
//       somma += numeroCorrente;
//     }
//   }

//   return somma;
// }


// const user = {
//   username : "ginetto11",
//   email : "ginetto@gmail.com",
//   role: "user"
// }

// const userTwo = { ...user };

// console.log(user);
// console.log(userTwo);

// userTwo.username = "ginetta2"


// console.log(user);
// console.log(userTwo);



// const names = [ "gino", "gina", "ginetto", "gino", "gina", "ginetto", "gino", "gina", "ginetto", "gino", "gina", "ginetto"];

// const newNames = [ ...names ];

// console.log(names);
// console.log(newNames);

// newNames.push ("ginetta2");
// newNames.push ("ginetta2");
// newNames.push ("ginetta2");
// newNames.push ("ginetta2");
// newNames.push ("ginetta2");

// console.log(names);
// console.log(newNames);



const teamMembers = [
  {
    name: 'Wayne Barnett',
    role: 'Founder & CEO',
    image: 'wayne-barnett-founder-ceo.jpg',
  },
  {
    name: 'Angela Caroll',
    role: 'Chief Editor',
    image: 'angela-caroll-chief-editor.jpg',
  },
  {
    name: 'Walter Gordon',
    role: 'Office Manager',
    image: 'walter-gordon-office-manager.jpg',
  },
  {
    name: 'Angela Lopez',
    role: 'Social Media Manager',
    image: 'angela-lopez-social-media-manager.jpg',
  },
  {
    name: 'Scott Estrada',
    role: 'Developer',
    image: 'scott-estrada-developer.jpg',
  },
  {
    name: 'Barbara Ramos',
    role: 'Graphic Designer',
    image: 'barbara-ramos-graphic-designer.jpg',
  },
];

// const ulWrapper = document.getElementById("team-list");

// for (let index = 0; index < teamMembers.length; index++) {
//   const {name, role, image} = teamMembers[index];
//   const newElement = document.createElement("li");
//   newElement.textContent = `Name: ${name}, Role: ${role}, Image: ${image}`;
//   ulWrapper.append(newElement);
// }


  // {
  // {}  name: 'Barbara Ramos',
  // {}  role: 'Graphic Designer',
  // {}  image: 'barbara-ramos-graphic-designer.jpg',
  // },
  
const generateNewCard = ( singleMember ) => {
  // const name = singleMember.name;
  // const role = singleMember.role;
  // const image = singleMember.image;
  const { role, name, image } = singleMember;
  const newElement = document.createElement("div");
  newElement.classList.add("team-member");
  newElement.innerHTML = `
    <div class="card-image">
      <img src="./img/${image}" alt="Photo of ${name}" />
    </div>
    <div class="card-text">
      <h3>${name}</h3>
      <p>${role}</p>
    </div>`;
  return newElement;
}



function renderTeamPage(teamMembers, wrapperId){
  const wrapper = document.getElementById(wrapperId);

  for (let index = 0; index < teamMembers.length; index++) {
    const currentTeamMember = teamMembers[index];
    wrapper.append(generateNewCard(currentTeamMember));
  }

}

renderTeamPage(teamMembers, "team-container");