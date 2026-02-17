let cl = console.log;

let tablebody = document.getElementById('tablebody');
let studentform = document.getElementById('studentform');
let submitbtn = document.getElementById('submitbtn');
let updatebutton = document.getElementById('updatebutton')
let fname = document.getElementById('fname');
let lname = document.getElementById('lname');
let email = document.getElementById('email');
let contact = document.getElementById('contact');

const stdArr = [
    {

        fname: "may",
        lname: "Doe",
        email: "May@gmail.com",
        contact: "9876543210",
        stdid: "a1b2c3d4-1a2b-4c5d-9e10-111213141516"
    },
    {
        fname: "Shivraj",
        lname: "Pathade",
        email: "sivraj.pathade@gmail.com",
        contact: "9123456780",
        stdid: "b2c3d4e5-2b3c-4d6e-8f11-212223242526"
    },
    {

        fname: "june",
        lname: "Doe",
        email: "june@gmail.com",
        contact: "9988776655",
        stdid: "c3d4e5f6-3c4d-4e7f-9a12-313233343536"
    },
    {

        fname: "rohit",
        lname: "sharma",
        email: "Rohit@gmail.com",
        contact: "9012345678",
        stdid: "d4e5f6a7-4d5e-4f8a-bc13-414243444546"
    }
];

function sweetalert(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer: 3000
    });
}

function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        let r = Math.random() * 16 | 0;
        let v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}


////CREATE and READ
function createtable(arr) {
    let result = '';

    arr.forEach((ele, i) => {
        result += `
                        <tr id = "${ele.stdid}">
                                        <td>${i + 1}</td>
                                        <td>${ele.fname} ${ele.lname}</td>
                                        <td>${ele.email}</td>
                                        <td>${ele.contact}</td>
                                        <td><i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role = "button"></i></td>
                                        <td><i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger" role = "button"></i></td>
                        </tr>
        `
    })
    tablebody.innerHTML = result;
}

function onAddStudent(eve) {
    eve.preventDefault();
    let obj = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        stdid: uuid()
    }
    studentform.reset();
    stdArr.push(obj)

    let tr = document.createElement('tr');
    tr.id = obj.stdid;
    tr.innerHTML = `
                                        <td>${stdArr.length}</td>
                                        <td>${obj.fname} ${obj.lname}</td>
                                        <td>${obj.email}</td>
                                        <td>${obj.contact}</td>
                                        <td><i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role = "button"></i></td>
                                        <td><i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger" role = "button"></i></td>
    `
    tablebody.append(tr);

    sweetalert(`The student ${obj.fname} ${obj.lname} is added succesfully...`, 'success')
}

///DELETE
function onRemove(eve) {
    let REMOVE_ID = eve.closest('tr').id;

    let getconfirm = confirm('Are you sure do you want to delete this student..')
    if (getconfirm) {
        let getindex = stdArr.findIndex((i) => i.stdid === REMOVE_ID);
        let std = stdArr.splice(getindex, 1);

        eve.closest('tr').remove();

        let tds = [...document.querySelectorAll('#tablebody tr td:first-child')];
        tds.forEach((td, i) => {
            td.innerHTML = i + 1
        })

        sweetalert(`The student ${std[0].fname} ${std[0].lname} is Remove succesfully...`, 'error')
    }
}

///EDIT patch data to form
let EDIT_ID
function onEdit(eve) {
    EDIT_ID = eve.closest('tr').id;
    let EDIT_OBJ = stdArr.find((f) => f.stdid === EDIT_ID);

    fname.value = EDIT_OBJ.fname;
    lname.value = EDIT_OBJ.lname;
    email.value = EDIT_OBJ.email;
    contact.value = EDIT_OBJ.contact;

    submitbtn.classList.add('d-none');
    updatebutton.classList.remove('d-none')
}

///update to database(array) and UI also
function onUpdateStudent(eve) {
    let UPDATED_OBJ = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        stdid: EDIT_ID
    }

    let getindex = stdArr.findIndex((i) => i.stdid === EDIT_ID);
    stdArr[getindex] = UPDATED_OBJ;

    let tr = [...document.getElementById(EDIT_ID).children];
    cl(tr)

    tr[1].innerText = `${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname}`
    tr[2].innerText = UPDATED_OBJ.email;
    tr[3].innerText = UPDATED_OBJ.contact;

    studentform.reset();
    submitbtn.classList.remove('d-none');
    updatebutton.classList.add('d-none');

    sweetalert(`The student ${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname} is Edited succesfully...`, 'success')
}


createtable(stdArr);
studentform.addEventListener('submit', onAddStudent)
updatebutton.addEventListener('click', onUpdateStudent)