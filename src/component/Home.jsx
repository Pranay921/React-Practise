import React from 'react'

function Home(){
    return <>
    <div className="maindiv space-x-4">
        <nav>
            <ul class="flex space-x-4">
                <li>about</li>
                <li>contact</li>
            </ul>
        </nav>
        <div>
            Hero Sectoin
        </div>
        <div>
            Feedback section
        </div>
    </div>
    <div>
        <ul class="text-5xl font-bold text-yellow-400 italic">tailwind css</ul>
    </div>
    </>;
}
export default Home;