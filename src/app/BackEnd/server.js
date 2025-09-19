
const {MongoClient} = require('mongodb');


//create a handling object for connection name and object
const connObject = {
    url:{name: "", object:{}},
    database:{name: "", object:{}},
}



export async function setConnection(string){

    connObject.url.name = string;
    
    try {
         //establish Mongo server
        connObject.url.object = new MongoClient(connObject.url.name);
        //listen for connection using url
        await connObject.url.object.connect();
        //send response to console
        console.log('\n\nSuccessful reach to ' + connObject.url.name);

       } catch (error) {
        console.log(connObject.url.name + 'is an invalid endpoint.');
    }
}
    // //look for databse under specified endpoint
    // let database = await endPoint.db(connDetails.database);
    //     console.log(database);
 




