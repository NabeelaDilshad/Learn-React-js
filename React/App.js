/*
to create
<div>
<div>
   <div>
   <h1> hello i m h1</h1>
    <h2> hello i m h2</h2>
    </div>
    </div>
</div>
*/


const parent= React.createElement('h1',{id:'parent'}, 
     [React.createElement(("div1"),{id:'child1'},
     React.createElement('h1',{},'hello i m h1 from child1')),

     React.createElement(("div2"),{id:'child2'},
     React.createElement('h2',{},'hello i m h2 from child 2'))
])



console.log(parent);
/*
const heading = React.createElement(
  "h1",
  { id: "heading" },
  "hello world from react"
);*/
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
