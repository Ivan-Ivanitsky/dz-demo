// 'use strict'

// console.log('подготовка...')

// setTimeout(() => {

//     console.log('загрузка...')
//     const product = {
//         name: 'TV',
//         price: '2000'
//     }

//     setTimeout(() => {
//         product.status = 'order'

//         console.log(product)

//     }, 2000)
// }, 2000)

// // чтобы не попасть в ловушку CALLHEAL - используем PROMISE



// // используем Promise
// console.log('подготовка...')

// const req = new Promise(function (resolve, reject) {
//     setTimeout(() => {

//         console.log('загрузка...')
//         const product = {
//             name: 'TV',
//             price: '2000'
//         }

//         resolve(product);
//     }, 2000)
// })


// req.then((product) => {
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             product.order = true
//             resolve(product)
//         },2000)
//     }).then(data=>{
//         console.log(data);
//     })
// })



//Пишем promise самостоятельно
//     console.log("loading...")
// const req = new Promise((resolve , reject) =>{
//     setTimeout(()=>{
//         console.log('prepare Car...')
//         const Car = {
//             name : 'Toyta',
//             model : 'hechback',
//             price : '10000$'
//         }
//         resolve(Car)
//     },2000)
// }).then(Car=>{
//     return new Promise((resolve , reject)=>{
//         setTimeout(()=>{
//             Car.number = 2
//             resolve(Car);
//         },2000);
//     });
// }).then(ready=>{
//     console.log(ready);
// })





// еще один пример   с промисом 


// var promiseCount = 0;
// console.log(promiseCount)
// function testPromise() {
//   var thisPromiseCount = ++promiseCount;

//   var log = document.getElementById('log');
//   log.insertAdjacentHTML('beforeend', thisPromiseCount)

//   // Создаём промис, возвращающее 'result' (по истечении 3-х секунд)
//   var p1 = new Promise(
//     // Функция разрешения позволяет завершить успешно или
//     // отклонить промис
//     function(resolve, reject) {
//       log.insertAdjacentHTML('beforeend', thisPromiseCount)
//       // Это всего лишь пример асинхронности
//       window.setTimeout(
//         function() {
//           // Обещание исполнено!
//           resolve(thisPromiseCount)
//         }, Math.random() * 2000 + 1000);
//     });

//   // Указываем, что сделать с исполненным промисм
//   p1.then(
//     // Записываем в протокол
//     function(val) {
//       log.insertAdjacentHTML('beforeend', val);

//   log.insertAdjacentHTML('beforeend', thisPromiseCount);
// });


//     if ("Promise" in window) {
//   let btn = document.getElementById("btn");
//   console.log(btn)
//   btn.addEventListener("click",testPromise);
//         } else {   
//     log = document.getElementById('log');
//     log.innerHTML = "Демонстрация невозможна, поскольку ваш браузер не поддерживает интерфейс <code>Promise<code>.";  
//         }
//     }


// let arrayNum = [1, 2, 2, 3, 4, 4, 5]

// let unqiArr = arrayNum.filter((item,id)=> arrayNum.indexOf(item)===id)
// let unqiArr2 = [...new Set(arrayNum)]



let userArr = [{name:'ivan'},{name:'ivan'},{name:'igor'}]

let unqiArr3 = [] 
let arrayNum = [1, 2, 2, 3, 4, 4, 5]
// let res = []


// for(let i=0; i<arrayNum.length; i++){
//     let exist = true
//     for(let j=0; j<res.length; j++){
//         if(res[j]===arrayNum[i]){
//             exist = false
//         }
//     }

//     if(exist){
//         res.push(arrayNum[i])
//     }
// }

// console.log(res)

// function sum(arr){
//     return arr.reduce((acc,item)=>{
//         acc+=item
//         return acc
//     },0)
// }

// sum([1, 2, 3, 4])

// function reverse(str){
//     return str.split('').reverse().join('')
// } 

// console.log( reverse("hello"))


// function reverse2(str){
//     let w = ''

//     for(let i=str.length-1; i>=0; i--){
//         w += str[i]
//     }
//     console.log(w)
// }

// reverse2("hello")


// function unique(arr) {
//   return  arr.reduce((acc,item)=>{
//         if(!acc.includes(item)){
//             acc.push(item)
//         }
//         return acc
//     },[])
// }



// function unique2(arr) {
//   return  arr.filter((item,id)=> arr.indexOf(item)===id)
// }


// function unique3(arr) {
//     let res = []

//     for(let item of arr){
//         let isUnique = true
//         for(let val of res){
//             if(val === item){
//                 isUnique = false
//             }
//         }
//         if(isUnique){
//             res.push(item)
//         }
//     }
//     return res
// }

// console.log(unique([1, 2, 2, 3, 4, 4, 5])) 
// console.log(unique2([1, 2, 2, 3, 4, 4, 5]))
// console.log(unique3([1, 2, 2, 3, 4, 4, 5]))





// const users = [
//   { id: 1, name: "Катя" },
//   { id: 2, name: "Петя" },
//   { id: 1, name: "Катя2" }
// ];
const transactions = [
  { id: 1, user: "Катя", amount: 250 },
  { id: 2, user: "Петя", amount: 150 },
  { id: 3, user: "Катя", amount: 300 },
  { id: 4, user: "Вася", amount: 100 },
  { id: 5, user: "Петя", amount: 200 },
  { id: 6, user: "Катя", amount: 250 },
];


function unique(arr){
  // let res = []
  // let u = new Set()
  // for(let k of arr){
  //   let x = `${k.user}|${k.amount}`
  //   if(!u.has(x)){
  //     u.add(x)
  //     res.push(k)
  //   }
  // }
  // return res

  // return Array.from(new Map(arr.map(el=> [`${el.amount} ${el.user}`,el])).values())

 return arr.filter(item=> item.user!=='Катя')
}

console.log(unique(transactions))

// function unique1 (arr){
//  return Array.from(new Map(arr.map(el=>[el.user,el])).values())
// }

// console.log(unique1(orders))





// var a =10

// console.log(a)


// a=5

// console.log(a)

// for (var i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), 100);
// }

// for (let j = 0; j < 3; j++) {
//   setTimeout(() => console.log(j), 100);
// }


// function isEven(num){
//   return num % 2 === 0  
// }

// console.log(isEven(1))


// function reverseString(str){
//   return str.split('').reverse().join('')
// }

// console.log(reverseString("hello"))


// const arr = [1, 2, 3, 4, 5];

// function qwadratic(){
//   return arr.map(item=> item**2)
// }


// const users = [
//   { id: 1, name: "Alice", age: 17 },
//   { id: 2, name: "Bob", age: 22 },
//   { id: 3, name: "Charlie", age: 19 },
//   { id: 4, name: "David", age: 15 }
// ];


// function createElError(mes){
//     console.log(mes)
//   let elemEmessage = document.createElement('span')
//   elemEmessage.classList.add('error-message')
//   elemEmessage.textContent=mes
//   document.body.append(elemEmessage)
// }

// async function fecthing(url,ms){
//   return new Promise((res,reg)=>{
//     const t = setTimeout(()=>{reg(new Error('Чтото пошло не так'))},ms)
//     fetch(url).then(r=>{if(r.ok) r.json()})
//     .then(data=>{clearTimeout(t);res(data)})
//     .catch(err=>{
//       clearTimeout(t);
//       const error = new Error('Сетевая Ошибка ' + err.message)
//       createElError(error);
//       reg(err.message)})
//   })
// }

// const result = await fecthing('ttps://api.artic.edu/api/v1/artworks/search?q=cats',2000)


// console.log(result)

function uniqueNum(arr){
    return [...new Set(arr)]
}

function uniqueNum1(arr){

    let res = []
  for(let el of arr){
    if(!res.includes(el)){
      res.push(el)
    }
  }
  return res
}

 console.log(uniqueNum1([1, 2, 2, 3, 1, 5, 3])); // o(log n^2)

 console.log(uniqueNum([1, 2, 2, 3, 1, 5, 3])); // o(log n)




 const orders = [
  { id: 101, userId: 1, amount: 50 },
  { id: 102, userId: 2, amount: 15 },
  { id: 101, userId: 1, amount: 50 }, // дубликат по id
  { id: 103, userId: 1, amount: 35 },
  { id: 104, userId: 2, amount: 40 },
];
  // let key = new Set()
  // users.reduce((acc,item)=>{
  //     if(!key.has(item.id)){
  //        key.add(item.id)
  //        acc[item.userId]
  //     }
  //     console.log(acc)
  //     return acc
  // },{})

function uniqueUsers(users){
  let key = new Set()
  let total = Object.create(null)
  let res = []

  for(let el of users){
    if(!key.has(el.id)){
       key.add(el.id)
       res.push(el)

      let userId = String(el.userId)

      if(total[userId]===undefined){
        total[userId] = 0
      }
      total[userId] += Number(el.amount) 
    }

  }


  return {res,total}
}

 console.log(uniqueUsers(orders))


   // let res = []
  // let totalUser = {}
  // let key = new Set()
  // for(let el of users){
  //   if(!key.has(el.id)){
  //      key.add(el.id)
  //      res.push(el)
  //   }
  // }


  // for(let t of res){
  //   if(!totalUser[t.userId]){
  //     totalUser[t.userId] = 0
  //   }  
  //   totalUser[t.userId] +=t.amount
  // }
  // return totalUser



  const section = document.querySelectorAll('.section')
  // const opt = {  root: null,           // следим относительно viewport
  //     rootMargin: "0px",    // без отступов
  //     threshold: 0.5}


  // function clBack(entries,observe){
  //   entries.forEach(e=>{
  //     if(e.isIntersecting){
  //       if(e.target.classList.contains('section-2')){
  //         document.querySelector('.header').classList.add('hidden')
  //       }
  //       if(e.target.classList.contains('section-3')){
  //         document.querySelector('.header').classList.remove('hidden')
  //       }
  //     }
  //         else{
  //         document.querySelector('.header').classList.remove('hidden')
  //       }
  //   })
  // }


  // console.log(section)

  // const interSection = new IntersectionObserver(clBack,opt)


  // section.forEach(el=>{
  //     interSection.observe(el)
  // })


  // const header = document.querySelector('.header')

  // const io = new IntersectionObserver(entries=>{
  //     for( let entry of entries){
  //       if(entry.isIntersecting){
  //         if(entry.target.classList.contains('section-2') && entry.isIntersecting){
  //           header.classList.add('hidden')
  //         }
  //         if(entry.target.classList.contains('section-3')&& entry.isIntersecting){
  //           header.classList.remove('hidden')
  //         }
  //       }else{
  //         header.classList.remove('hidden')
  //       }

  //     }
  // },{
  //     root:null,
  //     threshold:1,
  //     rootMargin:'100px'  
  // })

  // for(let el of section){
  //     io.observe(el)
  // }




// const header = document.querySelector('.header')



// window.addEventListener('scroll',(e)=>{
//   if(window.pageYOffset <=100){
//      header.classList.remove('hidden')
 
//   }
//   else if(window.pageYOffset > 100){
//     header.classList.add('hidden')
//   }
//   if(window.pageYOffset + window.innerHeight>=document.documentElement.scrollHeight - 80){
//     header.classList.remove('hidden')
      
//   }
// })


const url = 'https://picsum.photos/v2/list?page=1&limit='


 function delay(ms,callBack){
  return new Promise((res)=> setTimeout(res,ms))
}


function errorMessage(msg){
  let message = document.createElement('span')
  message.style.color = 'red'
  message.textContent = msg
  document.body.appendChild(message)
}



function createElements(img,aut){
  let card = document.createElement('div')
  card.classList.add('card')
  card.innerHTML = `
          <div class="card-content">
                <div class="card-title">${aut}</div>
                <div class="card-img"><img src=${img}></img></div>
                <div class="card-description"></div>
          </div>
  `
  return card
}


function uploadCard(data){
  let card
  let cardsWrapper =document.querySelector('.cards-wrapper')
  data.forEach(el=>{
    let {download_url,author} = el
     card =  createElements(download_url,author)
    cardsWrapper.appendChild(card)
  })
  lazyScroll(card)
}


function lazyScroll(c){
  let count = 1
  const lazy = new IntersectionObserver((entries)=>{
    entries.forEach(el=>{
      if(el.isIntersecting){
          lazyUpload(count)
      }
    })
  },{
    root:null,
    threshold:0.5,
    rootMargin:'0px'
  })
  lazy.observe(c)
}

async function lazyUpload(c){
    const cards = document.querySelectorAll('.card').length
    let start = cards +c
    console.log(start)
    await delay(2000)
    feching(url,start)
 }

    



async function feching(u,li){
  try{  
    const res = await fetch(u+`${li}`)
    if(!res.ok){
      errorMessage( res.message  +  new Error(' Что-пошло не так'))
    } 
    const data = await res.json()
    uploadCard(data)
  }catch(err){
      await delay(2000)  
      errorMessage(err.message + new Error(' Что-то сломалось'))
  }

}


feching(url,5)





// for(let i=0; i<20; i++){
//   const num = document.createElement('div')
//   num.textContent = i
//   num.classList.add('nums')
//   num.style.cssText = `border:solid,1px; width:19px`
//   document.body.append(num)
// }

// const nums = document.querySelectorAll('.nums')

// nums.forEach(el=>{
//   el.addEventListener('click',(e)=>{
//     e.preventDefault()
//     let length = Math.round(50 / 15)
//     let start = length * Number(el.textContent)
//     let end = start + length
//     console.log(start,end)
//   })
// })