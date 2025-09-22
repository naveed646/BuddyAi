import { useEffect, useState } from "react";
import { CheckHeading, ReplaceCheckHeading } from "../helper";

const Giveans = ({ ans, totle, index, type }) => {
    const [heading, setHeading] = useState(false)
    const [answer, setAnswer] = useState(ans)

    useEffect(() => {
        if (CheckHeading(answer)) {
            setHeading(true);
            setAnswer(ReplaceCheckHeading(answer))
            setAnswer(RreplaceCheckHeading(answer))

        }
    }, [])


    return (
        <>

            {
                index == 0 && totle > 1 ? <span className="pt-2 text-xl block text-white">{answer}</span> : heading ? <span className="pt-2 text-lg block text-white">{answer}</span> : <span className={type='q'? 'p-1': 'pl-5'}>{answer}</span>
            }
        </>
    )
}
export default Giveans;