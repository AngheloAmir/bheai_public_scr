export default function GridSelection ({children} : {children?: React.ReactNode}) {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            columnGap: '10px',
            rowGap:    '16px',
            width:     '96%',
            margin:    '16px auto',
        }}>
            {children}
        </div>
    )
}
