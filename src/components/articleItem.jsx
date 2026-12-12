import { useEffect, useRef, useState } from "react"
import { useUpdateArticle } from '../hooks/useUpdateArticle'
import { MyPortal } from "./myportal"
import { motion } from "framer-motion"

export function ArticleItem({ article, handleArticleModification }) {
    const itemInputRef = useRef()
    const { mutate, isPending, isSuccess } = useUpdateArticle()
    const [isWritting, setIsWritting] = useState(false)
    const [title, setTitle] = useState(article.title)
    const [isSaved, setIsSaved] = useState(false)
    const handleTitle = (value) => {
        setTitle(value)
    }
    

    useEffect(() => {
        if (!isSuccess) return
        setIsSaved(true)
        setIsWritting(false)
        const timer = setTimeout(() => {
            setIsSaved(false)
        }, 2000)

        return () => clearTimeout(timer)

    }, [isSuccess])


    useEffect(() => {
        if (isWritting) {
            itemInputRef.current.select()
            itemInputRef.current.focus()
        }
    }, [isWritting])

    const saveChange = () => {
        mutate({ id: article.id, payload: { ...article, title: title, date: new Date().toISOString() } })
    }
    const handleKeyDown = (key) => {
        if (key === 'Enter') {
            saveChange()
        }
        if (key === 'Escape') {
            setIsWritting(false)
            setTitle(article.title)
        }
    }


    return <tr>
        {isSaved && <MyPortal>
            <motion.p
                className="alert alert-outline alert-success top-15 bg-primary/30 py-5 text-sm absolute w-9/10"
                style={{ left: "50%", transform: "translateX(-50%)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
            >
                L'article a été enregistrer avec succès ✅
            </motion.p>
        </MyPortal>
        }

        <td> {article.id} </td>
        <td>{isWritting ?
            <label htmlFor="titleInput"
                className={`input ${isPending ? 'skeleton' : ''} `}
                disabled={isPending ? true : false} >
                <input type="text"
                    ref={itemInputRef}
                    id="titleInput"
                    value={title}
                    onBlur={saveChange}
                    onKeyDown={(e) => handleKeyDown(e.key)}
                    onChange={(e) => handleTitle(e.target.value)} />
                {isPending ? <span className="loading loading-spinner"></span> : ''}
            </label>
            :
            <span className="flex hover:text-primary"
                onDoubleClick={() => setIsWritting(true)}>{title}</span>

        }</td>
        <td className='text-xs text-neutral-content/80'> {article.date} </td>
        <td> {article.status === 'publié' ?
            <span className='text-success font-bold'>Publié</span>
            :
            <span className='text-error font-bold'>Retiré</span>}
        </td>
        <td>
            <button className='btn btn-secondary  btn-outline'
                onClick={() => handleArticleModification(article.id)}>🖋️Modifier</button>
        </td>
    </tr>
}