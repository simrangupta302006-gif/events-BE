let { MongoClient, ObjectId } = require("mongodb");
let url = process.env.MONGO_URL;

let add = async (obj, res) => {
    const client = new MongoClient(url);

    try {
        await client.connect();

        const db = client.db("Mern");
        const collection = db.collection("events");

        const result = await collection.insertOne(obj);
        res.send(result);
    } catch (err) {
        console.log(err);
        res.status(500).send(err);
    } finally {
        await client.close();
    }
};

let get = async (res) => {
    const client = new MongoClient(url);

    try {
        await client.connect();

        const db = client.db("Mern");
        const collection = db.collection("events");

        const result = await collection.find().toArray();
        res.send(result);
    } catch (err) {
        console.log(err);
        res.status(500).send(err);
    } finally {
        await client.close();
    }
};

let updateBooking = async (id, obj, res) => {
    const client = new MongoClient(url);

    try {
        await client.connect();

        const db = client.db("Mern");
        const collection = db.collection("events");

        const result = await collection.updateOne(
            { _id: new ObjectId(id) },
            { $set: obj }
        );

        res.send(result);
    } catch (err) {
        console.log(err);
        res.status(500).send(err);
    } finally {
        await client.close();
    }
};

let deleteBooking = async (id, res) => {
    const client = new MongoClient(url);

    try {
        await client.connect();

        const db = client.db("Mern");
        const collection = db.collection("events");

        const result = await collection.deleteOne({
            _id: new ObjectId(id)
        });

        res.send(result);
    } catch (err) {
        console.log(err);
        res.status(500).send(err);
    } finally {
        await client.close();
    }
};

module.exports = { add, get, updateBooking, deleteBooking };