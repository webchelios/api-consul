import { Server } from "./presentation/server"

(async() => {
    start()
})()


async function start() {
    const server = new Server()
    server.init()
}