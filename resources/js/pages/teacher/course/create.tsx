import React from 'react'
import { useForm, usePage } from '@inertiajs/react'
import { SharedData } from '@/types'

export default function create() {
    const { users, categories } = usePage<SharedData>().props
    const  { data, setData, post, processing, errors } = useForm({
        name: "",
        description: "",
        price: "",
        category_id: "",
        status: "",
        owner_id: "",
    })

    function handleSubmit(e)  {
        e.preventDefault()
        //console.log('hi')
        post('/teacher/course/store')
    }

  return (
    <>
        <p>Create Course</p>

        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name" >Name: </label>
                <input type="text" name='name' id='name' value={data.name} onChange={(e) => setData('name', e.target.value)} required/>
                {errors.name && <div>{errors.name}</div>}
            </div>

            <div>
                <label htmlFor="description">Description: </label>
                <textarea name="description" id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} required/>
                {errors.description && <div>{errors.description}</div>}
            </div>

            <div>
                <label htmlFor="price" >Price: </label>
                <input type="number" name='price' id='price' value={data.price} onChange={(e) => setData('price', e.target.value)} required/>
                {errors.price && <div>{errors.price}</div>}
            </div>

            <div>
                <label htmlFor="category_id" >Category id: </label>
                <select name="category_id" id="category_id" value={data.category_id} onChange={(e) => setData('category_id', e.target.value)}>
                    <option value="">Select Category</option>
                        {categories && categories.map(category => 
                            <option key={category.id} value={category.id}>
                                {category.name} (ID: {category.id})
                            </option>
                        )}
                </select>
                {errors.category_id && <div>{errors.category_id}</div>}
            </div>
            
            <div>
                <label htmlFor="status" >Status: </label>
                <select name="status" id="status" value={data.status} onChange={(e) => setData('status', e.target.value)}>
                    <option value="">Select Status</option>
                        {['published', 'draft', 'inactive'].map(status => 
                            <option key={status} value={status}>
                                {status}
                            </option>
                        )}
                </select>
                {errors.status && <div>{errors.status}</div>}
            </div>

            <button type='submit' disabled={processing}>Create Course</button>
        </form>
    </>
  )
}
