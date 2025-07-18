abstract class Server {
    abstract start(): void;
    abstract stop():void
}

class HTTPServer extends Server {
    start(): void {
        console.log('HTTP server started');
    }
    stop(): void {
        console.log('HTTP server stoped');
    }
}

class WebSocketServer extends Server {
    start(): void {
        console.log('WebSocketServer started');
    }

    stop(): void {
        console.log('WebSocketServer stoped');
    }
}

const server1 = new HTTPServer()
const server2 = new HTTPServer()
const webServer1 = new WebSocketServer()
const webServer2 = new WebSocketServer()

// для рестарта
function addRestart(targetClass: Server): void{
(targetClass as any).restart = function (){
    console.log(`Restarting ${this.constructor.name}...`);
    this.stop()
    this.start()
}
}


// Декоратор для логування
function addLogingStart(targetClass: Server):void {
    const originalStart = targetClass.start.bind(targetClass)
    const originalStop = targetClass.stop.bind(targetClass)

    targetClass.start = function(){
        console.log(`[${new Date().toLocaleString()}] Starting ${this.constructor.name}....`);
        originalStart()
    }

    targetClass.start = function(){
        console.log(`[${new Date().toLocaleString()}] Stopping ${this.constructor.name}....`);
        originalStop()
    }
}

// Декоратор для проверки доступа
function addCheckAccessToStop(targetClass: Server): void{
    const originalStop = targetClass.stop.bind(targetClass)

    targetClass.stop = function () {
        console.log(`Checking access for ${this.constructor.name}`);
        originalStop()
    }
}

// тесты

addRestart(server1)
addRestart(webServer1)
addLogingStart(server1)
addLogingStart(webServer1)
addCheckAccessToStop(server1)
addCheckAccessToStop(webServer1)


// console.log(server2);
// console.log(webServer2);

console.log(server1);
server1.start();
(server1 as any).restart()

console.log(webServer1);
webServer1.start();
(webServer1 as any).restart()
