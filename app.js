document.addEventListener('DOMContentLoaded', () => {
    const memberForm = document.getElementById('member-form');
    const membersTableBody = document.querySelector('#members-table tbody');
    let members = JSON.parse(localStorage.getItem('members')) || [];
    let editingMemberId = null;

    const renderMembers = () => {
        membersTableBody.innerHTML = '';
        members.forEach(member => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><img src="${member.photo}" alt="Foto de ${member.fullname}" width="50"></td>
                <td>${member.fullname}</td>
                <td>${member.age}</td>
                <td>${member.phone}</td>
                <td>${member.address}</td>
                <td>${member.dob}</td>
                <td>${member.children}</td>
                <td>${member.maritalStatus}</td>
                <td>
                    <button class="edit-btn" data-id="${member.id}">Editar</button>
                    <button class="delete-btn" data-id="${member.id}">Eliminar</button>
                </td>
            `;
            membersTableBody.appendChild(row);
        });
    };

    const saveMembers = () => {
        localStorage.setItem('members', JSON.stringify(members));
    };

    const getPhotoAsBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    };

    memberForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const fullname = document.getElementById('fullname').value;
        const age = document.getElementById('age').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        const dob = document.getElementById('dob').value;
        const children = document.getElementById('children').value;
        const maritalStatus = document.getElementById('marital-status').value;
        const photoFile = document.getElementById('photo').files[0];
        let photo = 'https://via.placeholder.com/50'; // Default photo

        if (photoFile) {
            photo = await getPhotoAsBase64(photoFile);
        }

        if (editingMemberId) {
            // Editing existing member
            const member = members.find(m => m.id === editingMemberId);
            member.fullname = fullname;
            member.age = age;
            member.phone = phone;
            member.address = address;
            member.dob = dob;
            member.children = children;
            member.maritalStatus = maritalStatus;
            if (photoFile) {
                member.photo = photo;
            }
            editingMemberId = null;
        } else {
            // Adding new member
            const newMember = {
                id: Date.now(),
                fullname,
                age,
                phone,
                address,
                dob,
                children,
                maritalStatus,
                photo
            };
            members.push(newMember);
        }

        saveMembers();
        renderMembers();
        memberForm.reset();
        document.querySelector('button[type="submit"]').textContent = 'Agregar Miembro';
    });

    membersTableBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const id = parseInt(e.target.dataset.id);
            members = members.filter(member => member.id !== id);
            saveMembers();
            renderMembers();
        }

        if (e.target.classList.contains('edit-btn')) {
            const id = parseInt(e.target.dataset.id);
            const member = members.find(m => m.id === id);
            if (member) {
                document.getElementById('fullname').value = member.fullname;
                document.getElementById('age').value = member.age;
                document.getElementById('phone').value = member.phone;
                document.getElementById('address').value = member.address;
                document.getElementById('dob').value = member.dob;
                document.getElementById('children').value = member.children;
                document.getElementById('marital-status').value = member.maritalStatus;
                // Note: Photo is not pre-filled for editing for simplicity

                editingMemberId = id;
                document.querySelector('button[type="submit"]').textContent = 'Actualizar Miembro';
            }
        }
    });

    renderMembers();
});
