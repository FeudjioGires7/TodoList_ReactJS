// eslint-disable-next-line react/prop-types
export default function Card({color, children}) {
    
    const colorList = {
        'bg-green-500': 'bg-green-500',
        'bg-purple-500': 'bg-purple-500',
        'bg-yellow-500': 'bg-yellow-500'
    }

    const defaultColor = 'bg-slate-500'
        
    if(colorList[color] === color && colorList[color] !== undefined) {        
        return <span className={`${colorList[color]} p-1 rounded-md`}>
            {children}
        </span>
    } else {
        return <span className={`${defaultColor} p-1 rounded-md`}>
            {children}
        </span>
    }
    
    
      
}