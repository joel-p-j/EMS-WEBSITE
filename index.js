let employee_list=JSON.parse(localStorage.getItem('employee')) || []
let name=document.getElementById("name")
let age=document.getElementById('age')
let job=document.getElementById("job")
let salary=document.getElementById("salary")
let btn=document.getElementById("submit")
let table = document.getElementById('table')
let edit = false;
let editIndex = -1;
btn.addEventListener('click',add)
let search=document.getElementById('search')
let filteremp=document.getElementById('filter')

let filteredlist = [...employee_list]

filteremp.addEventListener('change',()=>{
    filterFunction(filteremp.value)
})


function filterFunction(q){
    if (q==="" || q.toLowerCase()==="all"){
        filteredlist=employee_list
        render(filteredlist)
    }
    else{
    filteredlist=employee_list.filter((x)=>{
        return x.job.toLowerCase()==q.toLowerCase()
       
        
    })
    render(filteredlist)
    }
    
}


function add(event){
    event.preventDefault()
    if(edit){
        let emp = employee_list.find(x => x.id == editIndex)
        let index = employee_list.indexOf(emp)
        employee_list[index] = {...emp, name:name.value,
        age:age.value,
        job:job.value,
        salary:salary.value}
        localStorage.setItem('employee_list',JSON.stringify(employee_list))
        filteredlist = [...employee_list]
        editIndex = -1;
        clearfields()
        render(filteredlist)
        btn.innerText='submit'
        return
    }
    if(!name.value||!age.value||!job.value||!salary.value){
        alert("some fields are missing")
    }
    let obj={
        id:Date.now(),
        name:name.value,
        age:age.value,
        job:job.value,
        salary:salary.value,
    }
    employee_list.push(obj)
    localStorage.setItem('employee',JSON.stringify(employee_list))
    filteredlist = employee_list
    clearfields()
    render(filteredlist)
}


function clearfields(){
    name.value=''
    age.value=''
    job.value=''
    salary.value=''
}


function render(arr){

    table.innerHTML=`
    <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Job</th>
                    <th>Salary</th>
                    <th>Actions</th>
                </tr>
                
    `
    arr.forEach(element => {
    table.innerHTML+=`
    <tr>
        <td>${element.name}</td>
        <td>${element.age}</td>
        <td>${element.job}</td>
        <td>${element.salary}</td>
        <td><button id="edit_btn" onClick="setedit(${element.id})">${editIndex === element.id ? 'cancel' : 'edit'}</button><button id="delete_btn" onClick="deleteemployee(${element.id})">Delete</button></td>
    </tr>
    `
   });

}





function deleteemployee(id){

    let okToDelete=confirm("are you sure want to delete")
    if(!okToDelete){
        return
    }
    employee_list = employee_list.filter((x) =>{
        return x.id !== id
    })
    filteredlist = employee_list
    localStorage.setItem('employee',JSON.stringify(filteredlist))

    render(filteredlist)


}

search.addEventListener('input',()=>{
    return searchEmployee(search.value)
})

function searchEmployee(q){
    let query=q.toLowerCase()
    filteredlist = employee_list.filter((emp)=>{
        if(emp.name.includes(query)|| emp.age.includes(query)|| emp.job.includes(query)|| emp.salary.includes(query)){
          return emp
        }
    })
    render(filteredlist)
}



function setedit(id){
    if(edit){
        edit = false
        editIndex = -1;
        clearfields();
        render(filteredlist)
        return;
    }
    edit = true;
    editIndex = id;
    render(filteredlist)
    let emp = employee_list.find((x) => x.id === id)
    name.value = emp.name,
    job.value = emp.job,
    age.value = emp.age,
    salary.value = emp.salary
    btn.innerText='update'

}




render(employee_list)


