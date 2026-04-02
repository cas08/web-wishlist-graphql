import {useEffect, useRef, useState} from 'react'
import {Container, Alert, Loader, Center} from '@mantine/core'
import {IconCheck, IconX} from '@tabler/icons-react'
import {useSearchParams, Link} from 'react-router-dom'
import {authApi} from '@/api/auth.api'

export function VerifyEmailPage() {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token')
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
    const [message, setMessage] = useState('')
    const calledRef = useRef(false)

    useEffect(() => {
        if (!token) {
            setStatus('error')
            setMessage('No verification token provided')
            return
        }

        if (calledRef.current) return
        calledRef.current = true

        authApi
            .verifyEmail(token)
            .then((res) => {
                setStatus('success')
                setMessage(res.message)
            })
            .catch(() => {
                setStatus('error')
                setMessage('Verification failed. The token may be invalid or expired.')
            })
    }, [token])

    return (
        <Container size={420} py={40}>
            {status === 'loading' && (
                <Center py="xl">
                    <Loader/>
                </Center>
            )}
            {status === 'success' && (
                <Alert icon={<IconCheck size={16}/>} title="Email Verified" color="green">
                    {message} You can now <Link to="/login">login</Link>.
                </Alert>
            )}
            {status === 'error' && (
                <Alert icon={<IconX size={16}/>} title="Verification Failed" color="red">
                    {message}
                </Alert>
            )}
        </Container>
    )
}
