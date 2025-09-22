import Giveans from './Giveans'
const QuestionAnswer=({items, index})=>{
    return(
        <>
        <div key={index + Math.random()} className={items.type == 'q' ? 'flex justify-end' : 'flex'}>
                    {
                      items.type == "q" ?
                        <li key={index + Math.random} className='text-right dark:bg-zinc-700 bg-red-200 border-8 dark:border-zinc-700 border-amber-100 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl w-fit p-1 '>
                          <Giveans ans={items.text} totle={1} type={items.type} index={index} /></li>
                        : items.text.map((ansItem, ansIndex) => (
                          <li key={ansIndex + Math.random} className='text-left p-1'><Giveans ans={ansItem} type={items.type} totle={items.lenght} index={ansIndex} /></li>
                        ))
                    }
                  </div>
        </>
    )
}

export default QuestionAnswer;