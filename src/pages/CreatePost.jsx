
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
    const Navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        axios.post("http://localhost:3000/create-post", formData)
        .then((res) => {
            Navigate("/feed")
              })
    }

    return (
        <section className='create-post-section'>
            <div>CreatePost</div>
            <h1>Create post</h1>

            <form onSubmit={handleSubmit}>
                <input type="file" name="image" accept="image/*" />
                <input type="text" name='caption' required />
                <button type='submit'>Submit</button>
            </form>

        </section>
    )
}

export default CreatePost;


