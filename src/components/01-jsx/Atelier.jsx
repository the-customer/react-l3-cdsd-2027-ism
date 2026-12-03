export default function JsxBasics(){
    const event = {
        name: 'Initiation à la robotique',
        location: 'Maison de la jeunesse de Dakar',
        participants: 18,
        capacity: 24
    }
    return (
        <article>
            <div>
                <h2>{ event.name }</h2>
                <p>{ event.location }</p>
            </div>
            <progress 
                value={ event.participants } 
                max={ event.capacity }/>
            <p>{ event.participants } inscrits sur { event.capacity } • { ' ' }
                <strong>
                    { event.capacity - event.participants } places disponibles
                </strong>
            </p>
        </article>
    )
}