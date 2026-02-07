import React, { useState } from 'react'
import '../Modify/Form.css'

const ExpensesForm = () => {
  const [expense,setExpense] = useState([])
  const[name,setName] = useState('');
  const[des,setDes] = useState('');
  const[price, setPrice] = useState('');
  const[cat,setCat] = useState('');
       
       function addItem  ()  {

        if(!name || !des || !cat || !price){
         alert('Please fill out all the above fields.');
         return;
        }
        if(Number(price) <= 0){
          alert('Please enter the valid price.');
          return;
        }
        const newItem = {
          id:Date.now(),
          Name: name,
          Description:des,
          Price:Number(price),
          Category:cat,
        };
        setExpense([...expense,newItem]);

        setName('');
        setDes('');
        setPrice('');
        setCat('');

      };
       function deleteItem (id) {
          setExpense(expense.filter(item => item.id !== id))
       };

       let total = 0;
       for(let i = 0; i < expense.length; i++ ){
            total = total + expense[i].Price;
       };
  return (
    <>
      <div className="theReal">
        <div className="header">Personal Expense Tracker</div>
        <div className="showStatus">
          {" "}
          💰 Total Spent :<span className="totalT"> $ {total} </span>{" "}
        </div>
        <div className="whole">
          <div className="container">
            <div className="secHeader">
              <div className="secondHeader">Add New Expense</div>
              <div className="secLine"></div>
            </div>
            <div className="form">
              <div className="input">
                <div className="inputs" id="item">
                  <label htmlFor="">🛒</label>
                  <input
                    type="text"
                    placeholder="Expense"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="inputs" id="des">
                  <label htmlFor="">📝</label>
                  <textarea
                    rows={5}
                    cols={44}
                    placeholder="Description"
                    className="textarea"
                    value={des}
                    onChange={(e) => setDes(e.target.value)}
                  ></textarea>
                </div>
                <div className="inputs" id="price">
                  <label htmlFor="">💰</label>
                  <input
                    type="Number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
                <div className="inputs" id="type">
                  <label htmlFor="">🏷️</label>
                  <input
                    type="text"
                    placeholder="Category"
                    value={cat}
                    onChange={(e) => setCat(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="button" onClick={addItem}>
              Add
            </div>
          </div>
        </div>
        <div className="viewForm">
          <h2>Your Expenses</h2>
          <div className="viewReal">
            {expense.length === 0 ? (
              <p className='no'>No expenses yet. add one above !</p>
            ) : (
              <div className="expenseLedger">
                {expense.map((item) => (
                  <div className="expenseRow" key={item.id}>
                    <div className="col name">
                      <span className="sName">Name </span>: {item.Name}
                    </div>
                    <div className="col description">
                      <span className="sName">Description </span>:{" "}
                      {item.Description}
                    </div>
                    <div className="col price">
                      <span className="sName">Price </span>: $ {item.Price}
                    </div>
                    <div className="col category">
                      <span className="sName">Category </span>: {item.Category}
                    </div>

                    <button
                      className="deletebtn"
                      onClick={() => deleteItem(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="last"></div>
      </div>
    </>
  );
}

export default ExpensesForm;

