1.  What is JSX, and why is it used?
Answer : JSX stands for JavaScript  XML. It lets you write HTML-like code directly inside JavaScript , which makes building user interfaces in React much easier and more readable.
Or,
React   turns that into real DOM elements.  It’s used because it’s clean, expressive, and blends logic with layout beautifully.

2. What is  the difference between State and Props?
Answer: Props  are like gifts from a parent  component to a child. They’re passed down and can’t be changed by the child.
Or,
State is like a  component’s personal memory. It’s internal and can change over time—like when a user clicks a button.

3. What is the useState hook, and how does it work?
Answer: useState is a React hook that lets your component remember things—like a score, a name, or whether a button was clicked.
Or,
It works like this:
a. You give it a starting value.
b. It gives you back two  things: the current value and a function to change it.
c. When you change the value, React re-renders the component to show the update.

4. How  can you share state between components in React?
Answer: React  components by lifting it up or using Context -
a. Lifting state up means  moving the state to a common parent and passing it down as props.
b.Context lets you create  global state that any component can access without passing props manually.

5. How is event  handling done in React?
Code:
<button onClick= {handleClick}>Click Me</button>
function handleClick() {
   alert("Button was clicked!");
}
