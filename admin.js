let store=[];
export default function handler(req,res){
if(req.method==='POST'){store.push(req.body);res.status(200).json({ok:true});}
}
export {store};
