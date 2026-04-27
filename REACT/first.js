// const element=React.createElement('h1',{id:'title00'},'Hello coder army');
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);
// JSX : javascript XML : LOOK LIKE HTML BUT ITS NOT HTML
// Babel : It is a transpiler which converts JSX code into normal javascript code that browser can understand
// const element = <h1 id='title'>Wassup bitchass nigga!</h1>
// const element2 = (<div id='title1' className="first">
//     <h1>Tupac</h1>
//     <h2>Eminem</h2>
//     <h3>Ice Cube</h3>
// </div>)
// const element3 = (<div id="title2" className="second">
//     <h2>Tupac songs</h2>
//     <h3>Eminem songs</h3>
//     <h4>Ice cube songs</h4>
// </div>)
// react component is a function that return value 
// const Abyss =function()
// {
//     return
//       <h1>hello</h1> ;
    
// }
// root.render(<div>
//     {element}
//     {element2}
//     {element3}
// </div>);
//{} this is the react component we can intitilaze number , array , null , string , tags, true, false , undefined, (but object cannot be intitialized because it dont understand the represnetation of objects in here)

// const age=10;
// const element=<h1>Helo Coder {age>12?<p>Adult</p>:<p>Kid</p>}</h1>
function App(props) // function ka naam hamesha first letter capital se hona chhahiye taki hame pata chale ki ye custom tag hai na ki html tag hai
{
    return (
        <h1 style={}>
            Kya haal hai veere {props.name} {props.age} 
        </h1>
    )
}
const element = <App name={"salik"} age={20} />;
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);