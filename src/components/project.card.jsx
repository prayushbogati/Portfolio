import Modal from "./modal"
import { useState } from "react"

export default function ProjectCard({ img, img2, name, desc, tech, link }) {
    const [showModal, setShowModal] = useState(false)

    return (
        <div>
            {/* modal */}
            {showModal && (
                <Modal
                    title={name}
                    img={img2}
                    desc={desc}
                    onClose={() => setShowModal(false)}
                    tech={tech}
                    link={link}
                />
            )}


            <div className="flex flex-col transition-all duration-300 ease-in-out hover:scale-101 hover:border-b border-gray-500 pb-5">
                <div className='h-90 w-full max-w-xl rounded-lg'>
                    <img src={img} alt={`${name} image`} className='inset-0 h-full w-full object-fill rounded-lg cursor-pointer' onClick={() => setShowModal(true)} />
                </div>

                <h2 className='text-center text-2xl my-5'>{name}</h2>
                <p className='text-center text-lg line-clamp-2'>{desc}</p>
                {/* <p className="text-right inline-block font-semibold hover:font-bold duration-200 text-blue-800 cursor-pointer" onClick={() => setShowModal(true)}>view more..</p> */}
            </div>
        </div>
    )
}