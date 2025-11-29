const input_fi = document.getElementById('input')
const btn = document.getElementById('button')
const img = document.getElementById('img')


btn.addEventListener('click',()=>{
  const input_val = input_fi.value.trim()
  if(input_val === ''){
    alert('please fill the input field')
    return;
  }
  const encoded_text = encodeURIComponent(input_val)
  const url = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encoded_text}`
  img.src= url
})