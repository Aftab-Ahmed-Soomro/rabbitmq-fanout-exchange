const amqp = require("amqplib")

const announceNewProduct = async ( prodouct ) => {
    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "new_product_launch"
        const exchangeType = "fanout"

        await channel.assertExchange(exchange, exchangeType, { durable:true })

        const message = JSON.stringify(prodouct)

        channel.publish(exchange, "", Buffer.from(message), { persistent:true })
        console.log("Sent => ", message)

        setTimeout(() => {
            channel.close()
        }, 500)
    } catch (error) {
        console.log("Error: ", error)
    }
}


announceNewProduct({ id:123, name: "Iphone 19 pro max", price: 600000 })