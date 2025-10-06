
const completedButtons = document.getElementsByClassName('completed');
for(const btn of completedButtons){
  btn.addEventListener("click",function(event){
        alert("Board Updated Successfully");
        
    event.preventDefault();
     btn.disabled = true;
     btn.classList.add("bg-gray-200");
    const task=document.getElementById('taskAssigned').innerText;
    let taskInt=parseInt(task);
    const tick=document.getElementById('increaseNumber').innerText; 
    let tickInt=parseInt(tick);
    const now = new Date();
    const formattedTime = now.toLocaleString();

    let timeadd = document.getElementById('addtime');
    if (taskInt > 0) {
      taskInt--;
      document.getElementById('taskAssigned').innerText = taskInt;
     tickInt++;
document.getElementById('increaseNumber').innerText=tickInt;
const card = btn.closest('.bg-white'); 
const title = card.querySelector('.titles').innerText;
const p = document.createElement('p');
p.innerText = `Completed "${title}" at ${formattedTime}`;
timeadd.appendChild(p);

    }
 if(taskInt===0){
  alert("🎉 All tasks have been completed successfully!");
 }
  });

}
 