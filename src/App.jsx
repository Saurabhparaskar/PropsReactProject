
import Card from './Component/Card'
import './Component/cards.css'
import "./App.css"
const App = () => {
  return (
    <div className='Card-container'>
      <Card user="Saurabh" age ={21 } img="https://img.freepik.com/free-photo/lifestyle-scene-anime-style-with-person-doing-daily-tasks_23-2151002599.jpg"/>
      <Card user="Himanshu" age ={23} img ="https://i.pinimg.com/736x/ff/92/cb/ff92cb1f6ce0d1222dffd6ecf9df7525.jpg"/>
      <Card user="Pratik" age ={20} img ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrvVDM4E1tcEL4xVQrBva0hEzS2zKsZDozxg&s"/>
      <Card user="Aditya" age ={23} img ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLlSGeo64I7x6W55DETCMNffk5TG_hHsSQiw&s"/>
      <Card user="Yash" age ={21} img ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRArcQ6XQ8_frytLqmgsRCmP5lHEVCPvdTIAA&s"/>
    </div>
  )
}

export default App
