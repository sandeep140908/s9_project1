import React from 'react'
import './Master.css'
function Master() {
    return (
        <div>

            <h2>KLU Registration Form</h2>
            <table>
                <tr>
                    <td>User Name:</td>
                    <td><input type="text" ></input></td>
                </tr>
                <tr>
                    <td>Password:</td>
                    <td><input type="password" ></input></td>
                </tr>
                <tr>
                    <td>Course Name:</td>
                    <td><input type="text" ></input></td>
                </tr>
                
                    <td><button class="btn-submit">Submit</button></td>
                
            </table>
            <hr></hr>
        </div>
    )
}

export default Master
