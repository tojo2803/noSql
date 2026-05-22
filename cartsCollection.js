
db.createCollection("Carts")

db.Carts.insertMany([
    {
        _id:1,
        userId: 1, 
        items: [
            {
                productId: 1, 
                quantity: 1,
        
            },
            {
                productId: 2, 
                quantity: 2,
            
            },
            {  
                productId: 3, 
                quantity: 3,
            
            }
        ],
        
        createdAt: new Date(),

    },
    {
        _id:2,
        userId: 2, 
        items: [
            {
                productId: 4,  
                quantity: 3,
                
            },
            {
                productId: 5, 
                quantity: 3,
                
            },
            {
                productId:6, 
                quantity: 3,
        
            }
        ],
        
        createdAt: new Date(),
    
    },
    {
        _id:3,
        userId: 3, 
        items: [
            {
                productId: 6,  
                quantity: 3,
                
            },
            {
                productId: 7, 
                quantity: 3,
                
            },
            {
                productId:8, 
                quantity: 3,
        
            }
        ],
        
        createdAt: new Date(),
    
    },
    {
        _id:4,
        userId: 4, 
        items: [
            {
                productId: 9,  
                quantity: 3,
                
            },
            {
                productId: 10, 
                quantity: 3,
                
            },
            {
                productId:11, 
                quantity: 3,
        
            }
        ],
        
        createdAt: new Date(),
    
    }
]);

