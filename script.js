const list = document.getElementById('list');
const pagination = document.getElementById('pagination');
const itemsPerPageSelect = document.getElementById('itemsPerPage');

let itemsPerPage = parseInt(itemsPerPageSelect.value);
let currentPage = 1;
let data = [];


for (let i = 1; i <= 20; i++) {
    data.push(`Item ${i}`); // Fixed template literal
}


displayData();


pagination.addEventListener('click', function (e) {
    if (e.target.tagName === 'SPAN'){
     currentPage = parseInt(e.target.textContent);
        displayData();
    }
});


itemsPerPageSelect.addEventListener('change', function (e) {
    itemsPerPage = parseInt(e.target.value);
    currentPage = 1;
    displayData();
});


function displayData() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = data.slice(startIndex, endIndex);

   
    list.innerHTML = '';
    pagination.innerHTML = '';

    
    paginatedData.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);

       
        setTimeout(() => {
            li.classList.add('fade-in');
        }, index * 100);
    });

   
    const totalPages = Math.ceil(data.length / itemsPerPage);

for (let i = 1; i <= totalPages; i++) {
        const pageLink = document.createElement('span');
        pageLink.textContent = i;
        pageLink.classList.add('pagination');
        if (i === currentPage) {
            pageLink.classList.add('active');
        }
        pagination.appendChild(pageLink);

}
}





