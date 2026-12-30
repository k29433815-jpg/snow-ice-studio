const menuData=[
  {id:1,name:'盛夏芒果雪花冰',category:'芒果雪花冰',price:150,desc:'金黃愛文芒果搭配細緻奶香雪花。',style:'mango'},
  {id:2,name:'芒果優格雪花冰',category:'芒果雪花冰',price:165,desc:'酸甜優格與芒果果肉清爽交織。',style:'yogurt'},
  {id:3,name:'雙果芒果雪花冰',category:'芒果雪花冰',price:175,desc:'芒果與草莓雙重果香，色彩繽紛。',style:'berry'},
  {id:4,name:'經典紅豆雪花冰',category:'紅豆雪花冰',price:110,desc:'綿密蜜紅豆鋪滿柔滑牛奶雪花。',style:'bean'},
  {id:5,name:'抹茶紅豆雪花冰',category:'紅豆雪花冰',price:135,desc:'微苦抹茶香襯托香甜紅豆。',style:'matcha'},
  {id:6,name:'紫米紅豆雪花冰',category:'紅豆雪花冰',price:140,desc:'紫米與紅豆熬煮，口感香糯。',style:'purple'},
  {id:7,name:'黑糖珍珠雪花冰',category:'加點配料',price:120,desc:'黑糖珍珠點綴雪花，香甜有嚼勁。',style:'pearl'},
  {id:8,name:'繽紛芋圓雪花冰',category:'加點配料',price:125,desc:'手作芋圓與地瓜圓，Q 彈雙色。',style:'taro'},
  {id:9,name:'清甜椰果雪花冰',category:'加點配料',price:115,desc:'晶透椰果佐清新雪花冰，爽口清甜。',style:'coconut'}
];
// 僅供課堂示範的店家帳密。
const demoAccount={username:'just',password:'just'};
function readLocalOrders(){
  try{const orders=JSON.parse(localStorage.getItem('snowice-orders')||'[]');return Array.isArray(orders)?orders:[]}catch{return []}
}
function saveLocalOrders(orders){localStorage.setItem('snowice-orders',JSON.stringify(orders))}
