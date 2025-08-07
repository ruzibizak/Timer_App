import React, { useRef, useState,useEffect } from 'react';
import type { FormEvent } from 'react';


const Stock = () => {
    const item=useRef<HTMLInputElement>(null);
    const quantity =useRef<HTMLInputElement>(null);

     // Initialize stock state from localStorage or as an empty object
    // If localStorage has a 'stock' item, parse it; otherwise, start with an empty object
    // This ensures that the stock persists across page reloads 
    // and is not lost when the component re-renders.
    // The useState hook is used to manage the stock state. 

    const [stock,setStock]=useState<{[key:string]:number}>(()=>{
        const savedStock = localStorage.getItem('stock');
        return savedStock ? JSON.parse(savedStock):{};
    });
    
    
    // Save stock to localStorage whenever it updates
  useEffect(() => {
    localStorage.setItem('stock', JSON.stringify(stock));
  }, [stock]);


    const additem = (e:FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
              if (!item.current || !quantity.current) {
    alert("Please fill out both item and quantity.");
    return;
  }

        const itemName= item.current.value;
        const itemQuantity = parseInt(quantity.current.value);
        if (!itemName || isNaN(itemQuantity)) {
            alert("Please enter valid item name and quantity.");
            return;
        }
    

        const newstock={...stock}
        if(newstock[itemName]){

            newstock[itemName] += itemQuantity
        }
        else{
            newstock[itemName]= itemQuantity;
        }
        setStock(newstock);
        item.current.value = '';
    quantity.current.value = '';

    }
    const deleteItem = (itemName: string)=>{
      const newstock = {...stock}
      delete newstock[itemName];
      setStock(newstock)
    }

  return (
   <div className='bg-blue-100 p-4'>
    <h1 className="text-center text-2xl font-bold">record your date here:</h1><br/>
      <form onSubmit={additem}  className="bg-white p-6 rounded shadow-md mb-6">
        <input type="text" placeholder="Item" ref={item} className="form-control"/><br/>
        <input type="number" placeholder="Quantity" ref={quantity} className="form-control"/><br/>
        <button type="submit" className="btn btn-success">Add Item</button>
        
      </form>
      <div className="">
      <table className="min-w-full bg-white rounded shadow-md">
        <thead className="bg-gray-200">
            <tr>
                <th className='py-2 px-4 text-left'>Item</th>
                <th className='py-2 px-4 text-left'>Quantity</th>
                <th className='py-2 px-4 text-left'>Actions</th>
            </tr>
        </thead>
        <tbody>
            {Object.entries(stock).map(([itemName,ItemQuantity])=>(

                <tr key={itemName} className="border-t">
                <td className="py-2 px-4">{itemName}</td>
                <td className="py-2 px-4">{ItemQuantity}</td>
               <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors"
              type="submit"  onClick={()=>deleteItem(itemName)}>delete Item</button>
              

                </tr>
            ))}
        </tbody>
        </table>
        </div>
    </div>
  );
};

export default Stock;
