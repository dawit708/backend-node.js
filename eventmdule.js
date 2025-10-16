const Eventemitter=require("node:events")//class
const emitter=new Eventemitter();//object
emitter.on("great",function (name) {
   console.log('hello,${name}');
    
})
emitter.emit("greet","dawit")