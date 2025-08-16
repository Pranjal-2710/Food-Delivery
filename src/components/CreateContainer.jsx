import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MdFastfood, MdCloudUpload, MdDelete, MdFoodBank } from 'react-icons/md';
import { RiMoneyRupeeCircleFill } from 'react-icons/ri';
import { categories } from '../utils/data';
import Loader from './Loader';
import { deleteObject, getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { storage } from '../firebase.config';
import { saveItem } from '../utils/firebaseFunctions';
import { getAllFoodItems } from '../utils/firebaseFunctions';
import { useStateValue } from '../context/StateProvider';
import { actionType } from '../context/reducer';
const CreateContainer = () => {
    const [title, setTitle] = useState('');
    const [calories, setCalories] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState(null);
    const [imageAsset, setImageAsset] = useState(null);
    const [fields, setFields] = useState(false);
    const [alertStatus, setAlertStatus] = useState('Danger');
    const [msg, setMsg] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [{foodItems},dispatch]=useStateValue()

    const uploadImage = (e) => {
        setIsLoading(true);
        const imageFile = e.target.files[0];
        console.log(imageFile);
        const storageref = ref(storage, `Images/${Date.now()}-${imageFile.name}`);
        const uploadTask = uploadBytesResumable(storageref, imageFile);

        uploadTask.on(
            'state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(progress);
            },
            (error) => {
                console.log(error);
                setFields(true);
                setMsg('Error while uploading : Try Again ⚠️');
                setAlertStatus('Danger');
                setTimeout(() => {
                    setFields(false);
                    setIsLoading(false);
                }, 4000);
            },
            () => {
                getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
                    setImageAsset(downloadURL);
                    setIsLoading(false);
                    setFields(true);
                    setMsg('Image uploaded successfully 😊');
                    setAlertStatus('Success');
                    setUploadProgress(0);
                    setTimeout(() => {
                        setFields(false);
                    }, 5000);
                });
            }
        );
    };

    const deleteImage = () => {
        setIsLoading(true);
        const deleteRef = ref(storage, imageAsset);
        deleteObject(deleteRef).then(() => {
            setImageAsset(null);
            setIsLoading(false);
            setFields(true);
            setMsg('Image deleted successfully 😊');
            setAlertStatus('Success');
            setTimeout(() => {
                setFields(false);
            }, 5000);
        });
    };

    const saveDetails = () => {
        setIsLoading(true)
        try{
            if((!calories || !price || !category || !imageAsset || !title)){
                setFields(true);
                setMsg('Required Field Must Be Filled');
                setAlertStatus('Danger');
                setTimeout(() => {
                    setFields(false);
                    setIsLoading(false);
                }, 4000);
            }
            else{
                const data={
                    id:`${Date.now()}`,
                    title:title,
                    imageURL: imageAsset,
                    category : category,
                    calories : calories,
                    qty:1,
                    price: price
                }
                saveItem(data)
                setIsLoading(false);
                setFields(true);
                setMsg('Data uploaded successfully 😊')
                clearData()
                setAlertStatus('Success')
                setTimeout(() => {
                    setFields(false)
                }, 5000);
            }
        }
        catch(error){
            console.log(error);
                setFields(true);
                setMsg('Error while uploading : Try Again ⚠️');
                setAlertStatus('Danger');
                setTimeout(() => {
                    setFields(false);
                    setIsLoading(false);
                }, 4000);
        }
        fetchData()
    }

    const clearData=()=>{
        setTitle("")
        setImageAsset(null)
        setCalories("")
        setPrice("")
        setCategory("Select Category")
    }

    const fetchData=async()=>{
        await getAllFoodItems().then(data=>{
          dispatch({
            type:actionType.SET_FOOD_ITEMS,
            foodItems: data
          })
        })
      }

    return (
        <div className='w-full min-h-screen flex items-center justify-center'>
            <div className='w-[90%] md:w-[75%] border border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center gap-4'>
                {fields && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`w-full p-2 rounded-lg text-center text-lg font-semibold ${
                            alertStatus === 'Danger' ? 'bg-red-400 text-red-800' : 'bg-emerald-400 text-emerald-800'
                        }`}
                    >
                        {msg}
                    </motion.p>
                )}
                <div className='w-full py-2 border-b border-gray-300 flex items-center gap-2'>
                    <MdFastfood className='text-xl text-gray-700' />
                    <input
                        className='w-full h-full text-lg bg-transparent outline-none border-none placeholder:text-gray-500 font-semibold text-textColor'
                        type='text'
                        required
                        value={title}
                        placeholder='Give a Title'
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className='w-full'>
                    <select
                        onChange={(e) => setCategory(e.target.value)}
                        className='rounded-full outline-none w-full text-base border-b-2 border-gray-300 p-2 cursor-pointer'
                    >
                        <option value='other' className='bg-white'>Select Category</option>
                        {categories &&
                            categories.map((i) => (
                                <option
                                    key={i.id}
                                    className='text-base border-0 outline-none capitalize text-headingColor'
                                    value={i.urlParameters}
                                >
                                    {i.Name}
                                </option>
                            ))}
                    </select>
                </div>

                <div className='group flex justify-center items-center flex-col border-2 border-dotted border-gray-400 w-full h-225 md:h-420 cursor-pointer rounded-lg'>
                    {isLoading ? (
                        <div className='relative w-full h-full flex flex-col items-center justify-center'>
                            <Loader />
                            <div className='w-full bg-gray-200 h-2 rounded-lg mt-2'>
                                <div
                                    className='bg-blue-600 h-full rounded-lg'
                                    style={{ width: `${uploadProgress}%` }}
                                ></div>
                            </div>
                            <p className='mt-2 text-gray-500 text-sm'>{Math.round(uploadProgress)}% done</p>
                        </div>
                    ) : (
                        <>
                            {!imageAsset ? (
                                <label className='w-full h-full flex flex-col items-center justify-center cursor-pointer'>
                                    <div className='w-full h-full flex flex-col items-center justify-center gap-2'>
                                        <MdCloudUpload className='text-gray-500 text-3xl hover:text-gray-800' />
                                        <p className='text-gray-500 text-lg hover:text-gray-800'>Click here to upload</p>
                                    </div>
                                    <input
                                        type='file'
                                        name='uploadimage'
                                        accept='image/*'
                                        onChange={uploadImage}
                                        className='w-0 h-0'
                                    />
                                </label>
                            ) : (
                                <div className='relative h-full'>
                                    <img src={imageAsset} alt='uploaded image' className='h-full w-full object-cover' />
                                    <button
                                        type='button'
                                        className='absolute bottom-3 right-3 p-3 rounded-full bg-red-500 text-xl cursor-pointer outline-none hover:shadow-md duration-500 transition-all ease-in-out'
                                        onClick={deleteImage}
                                    >
                                        <MdDelete className='text-white' />
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
                <div className='w-full flex flex-col md:flex-row items-center gap-3'>
                    <div className='w-full py-2 border-b border-gray-400 flex items-center gap-2'>
                        <MdFoodBank className='text-gray-700 text-2xl' />
                        <input
                            type='text'
                            required
                            value={calories}
                            placeholder='Calories'
                            className='h-full w-full text-lg bg-transparent outline-none border-none placeholder:text-gray-500 text-textColor'
                            onChange={(e) => setCalories(e.target.value)}
                        />
                    </div>

                    <div className='w-full py-2 border-b border-gray-400 flex items-center gap-2'>
                        <RiMoneyRupeeCircleFill className='text-gray-700 text-2xl' />
                        <input
                            type='text'
                            required
                            value={price}
                            placeholder='Price'
                            className='h-full w-full text-lg bg-transparent outline-none border-none placeholder:text-gray-500 text-textColor'
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>
                </div>
                <div className='flex items-center w-full'>
                    <button
                        type='button'
                        className='ml-0 md:ml-auto w-full md:w-auto border-none outline-none bg-emerald-500 px-12 py-2 rounded-lg text-lg text-white font-semibold'
                        onClick={saveDetails}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CreateContainer;