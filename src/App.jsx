
import './App.css'

function App() {
  const name="Rahul"
  const age=21

  const product={
    "name":"wireless mouse",
    "quantity":4,
    "price":499,
  }

  const stud={
    "name":"Anjali",
    "isPresent":true,
  }

  let firstName="amit"
  let lastName="sharma"

  const EMI=
    {
      "loanAmount":500000,
      "interestRate":8,
      "TenureYears":5
    }

  const sname="priya";
  const favSubjects=["maths","science","english"];

  const emp={
    "employeename":"Suresh",
    "basic":25000,
    "hra":10000,
  }

  const prod={
    "name":"smartphone",
    "price":20000,
    "discount":10
  }

  const order={
    "orderId":"ORD1234",
    "customerName":"Meena",
    "items":4,
    "totalPrice":3200
  }

  const temp={
    "city":"Mumbai",
    "temperature":30,
  }


  return (
    <>
      <h1>problem statments</h1>
      <hr />
      <h2>1. student greeting</h2>
      <p>Hello {name}, you are {age} years old.</p>
      <hr />

      <h2>2. Product price calculation</h2>
       <h4>product details:</h4>
        <p>product name: {product.name}</p>
        <p>product quantity: {product.quantity}</p>
        <p>product price: {product.price}</p>
        <p>total cost: {product.quantity*product.price}</p>
      <hr />

      <h2>3.conditional attendance status</h2>
      <p>student name: {stud.name}</p>
      <p>attendance status: {stud.isPresent ? "Present" : "Absent"}</p>
      <hr />

      <h2>4. full name formatting</h2>
      <p>First Name: {firstName}</p>
      <p>Last Name: {lastName}</p>
      <p>Full Name: {firstName}  {lastName}</p>
      <hr />

      <h2>5.Loan EMI display</h2>
      <p>Loan Amount: {EMI.loanAmount}</p>
      <p>Interest Rate: {EMI.interestRate}</p>
      <p>Tenure (Years): {EMI.TenureYears}</p>
      <p>EMI: { (EMI.loanAmount * EMI.interestRate/100) / (EMI.TenureYears * 12) }</p>
      <hr />

      <h2>6. favorite subject list</h2>
       <p> {sname}'s favorite subjects are:</p>
       <ul>
        {favSubjects.map((subject)=>(
          <li>{subject}</li>
        ))}
       </ul>
      <hr />

      <h2>7. Employee salary breakdown</h2>
        <p>Employee Name: {emp.employeename}</p>
        <p>Basic Salary: {emp.basic}</p>
        <p>HRA: {emp.hra}</p>
        <p>Total Salary: {emp.basic + emp.hra}</p>
      <hr />

      <h2>8. product discount price </h2>
       <p>original price: {prod.price}</p>
        <p>discount percentage: {prod.discount}%</p>    
        <p>final amount: {prod.price - (prod.price * prod.discount)/100}</p>
      <hr />

      <h2>9.online order</h2> 
      <p>order id: {order.orderId}</p>
      <p>customer name: {order.customerName}</p>
      <p>items: {order.items}</p>
      <p>total price: {order.totalPrice}</p>
      <hr />

      <h2>10.weather report</h2>
      <p>city: {temp.city}</p>
      <p>temperature: {temp.temperature}°C</p>
      <p>temprature in farenhit: {(temp.temperature * 9/5) + 32}°F</p>
      <hr />

    </>
  )
}

export default App
