const appointments = [
    {id:1, Name:"John Doe", Phone:"01712345678", Service:"General Consultation", Doctor:"Dr. Prasanta K Chanda", Date:"2025-12-12", Time:"09:00", Status:"pending"},
    {id:2, Name:"Jane Smith", Phone:"01898765432", Service:"Regular Checkup", Doctor:"Dr. Sudhakar Chandran Bose", Date:"2025-12-13", Time:"11:00", Status:"confirmed"},
    {id:3, Name:"Ali Khan", Phone:"01911223344", Service:"Lab Test", Doctor:"Dr. Nargis Fatema", Date:"2025-12-14", Time:"14:00", Status:"cancelled"},
];

let currentSearchType = 'name';
let currentEditId = null;

const appointmentsBody = document.getElementById('appointmentsBody');
const noAppointments = document.getElementById('noAppointments');
const searchInput = document.getElementById('searchInput');
const searchPhoneInput = document.getElementById('searchPhoneInput');
const filterStatus = document.getElementById('filterStatus');
const nameSearchBtn = document.getElementById('nameSearchBtn');
const phoneSearchBtn = document.getElementById('phoneSearchBtn');
const nameSearchBox = document.querySelector('.name-search');
const phoneSearchBox = document.querySelector('.phone-search');
const editModal = document.getElementById('editModal');
const closeEditModal = document.getElementById('closeEditModal');
const cancelEdit = document.getElementById('cancelEdit');
const editForm = document.getElementById('editForm');

function renderAppointments(data){
    appointmentsBody.innerHTML='';
    let filtered = data.filter(a=>{
        let searchTerm = currentSearchType==='name'?searchInput.value.toLowerCase():searchPhoneInput.value.toLowerCase();
        let status = filterStatus.value;
        return (!searchTerm || (currentSearchType==='name'?a.Name.toLowerCase():a.Phone.toLowerCase()).includes(searchTerm)) &&
               (!status || a.Status===status);
    });
    if(filtered.length===0){appointmentsBody.style.display='none';noAppointments.style.display='block'; return;}
    appointmentsBody.style.display='table-row-group'; noAppointments.style.display='none';
    filtered.forEach(a=>{
        let row=document.createElement('tr');
        row.innerHTML=`
        <td>${a.Name}</td>
        <td>${a.Phone}</td>
        <td>${a.Service}</td>
        <td>${a.Doctor}</td>
        <td>${a.Date} ${a.Time}</td>
        <td><span class="status status-${a.Status}">${a.Status}</span></td>
        <td>
            <button class="action-btn edit-btn" data-id="${a.id}"><i class="fas fa-edit"></i> Edit</button>
            <button class="action-btn delete-btn" data-id="${a.id}"><i class="fas fa-trash-alt"></i> Delete</button>
        </td>`;
        appointmentsBody.appendChild(row);
    });
    document.querySelectorAll('.edit-btn').forEach(btn=>{
        btn.onclick=e=>{
            currentEditId=parseInt(e.currentTarget.dataset.id);
            const appt=appointments.find(a=>a.id===currentEditId);
            document.getElementById('editId').value=appt.id;
            document.getElementById('editName').value=appt.Name;
            document.getElementById('editPhone').value=appt.Phone;
            document.getElementById('editService').value=appt.Service;
            document.getElementById('editDoctor').value=appt.Doctor;
            document.getElementById('editDate').value=appt.Date;
            document.getElementById('editTime').value=appt.Time;
            document.getElementById('editStatus').value=appt.Status;
            editModal.style.display='flex';
        };
    });
    document.querySelectorAll('.delete-btn').forEach(btn=>{
        btn.onclick=e=>{
            let id=parseInt(e.currentTarget.dataset.id);
            if(confirm('Delete this appointment?')){
                let index=appointments.findIndex(a=>a.id===id);
                if(index>-1){appointments.splice(index,1); renderAppointments(appointments);}
            }
        };
    });
}

searchInput.addEventListener('input',()=>renderAppointments(appointments));
searchPhoneInput.addEventListener('input',()=>renderAppointments(appointments));
filterStatus.addEventListener('change',()=>renderAppointments(appointments));
nameSearchBtn.onclick=()=>{currentSearchType='name'; nameSearchBtn.classList.add('active'); phoneSearchBtn.classList.remove('active'); nameSearchBox.style.display='block'; phoneSearchBox.style.display='none'; renderAppointments(appointments);};
phoneSearchBtn.onclick=()=>{currentSearchType='phone'; phoneSearchBtn.classList.add('active'); nameSearchBtn.classList.remove('active'); phoneSearchBox.style.display='block'; nameSearchBox.style.display='none'; renderAppointments(appointments);};
closeEditModal.onclick=cancelEdit.onclick=()=>editModal.style.display='none';
editForm.onsubmit=function(e){
    e.preventDefault();
    const id=parseInt(document.getElementById('editId').value);
    const appt=appointments.find(a=>a.id===id);
    if(appt){
        appt.Name=document.getElementById('editName').value;
        appt.Phone=document.getElementById('editPhone').value;
        appt.Service=document.getElementById('editService').value;
        appt.Doctor=document.getElementById('editDoctor').value;
        appt.Date=document.getElementById('editDate').value;
        appt.Time=document.getElementById('editTime').value;
        appt.Status=document.getElementById('editStatus').value;
        renderAppointments(appointments);
        editModal.style.display='none';
    }
};

renderAppointments(appointments);