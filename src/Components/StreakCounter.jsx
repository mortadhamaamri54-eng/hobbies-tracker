import React from 'react'
import { Activity } from 'react'
const Days=[ 
'Lundi',
'Mardi',
'Mercredi',
'Jeudi',
'Vendredi',
'Samedi',
'Dimanche']
export default function StreakCounter({activities}){
    const ActDays=[
        ...new Set(activities.map((activity)=>activity.day))
    ]
const sortedDays=Days.filter((day)=>ActDays.includes(day))
let streak=0
for(let i=sortedDays.length-1;i>=0;i--){
    if(sortedDays[i]=== Days[Days.indexOf(sortedDays[i])]){
        streak++
    }
    else {break}
}
return(
    <div className='bg-white rounded-xl shadow-md p-4 text-center'>
        <h2 className='text-lg font-bold text-indigo-600 mb-2 '>🔥 Streak actuel</h2>
        <div className='text-4x1 font-bold text-indigo-600 mb-2'>
            {streak}
        </div>
        <p className='text-gray-600'>jours consécutifs d’activités</p>
    </div>
)
}