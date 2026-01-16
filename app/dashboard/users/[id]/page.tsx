import React from 'react'

const userDetails = async  ({params} : {params : promise <{id:string}>}) => {
    const {id} = await params;
    return (
        <div>
            <h1> showing details for user # {id}</h1>
        </div>
    )
}
export default userDetails
