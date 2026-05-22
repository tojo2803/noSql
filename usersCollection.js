db.createCollection("Users")

db.Users.insertMany([
    {   
        _id: 1,
        name:"Jane Smith",
        email:"jane.smith@gmail.com",
        password:"jane123",
        adress:"456 Oak St, Springfield, USA",
        createdAt:new Date(),
    },
    {   
        _id:2,
        name:"Emily Johnson",
        email:"emily.johnson@gmail.com",
        password:"emily123",
        adress:"789 Pine St, Springfield, USA",
        createdAt:new Date(),   
    },
    {
        _id:3,
        name:"Michael Brown",
        email:"Brown@gmail.com",
        password:"michael123",
        adress:"321 Maple St, Springfield, USA",
        createdAt:new Date(),
    },
    {   
        _id:4,
        name:"Sarah Davis",
        email:"sarah@gmail.com",
        password:"sarah123",
        adress:"654 Cedar St, Springfield, USA",
        createdAt:new Date(),
    }

])


