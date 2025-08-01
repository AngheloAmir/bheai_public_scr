const localstoragekeyname = "app_color_mode";

const AppTheme = {
    getTheme: () :'dark' | 'light' => {
        const i = localStorage.getItem(localstoragekeyname);
        if( i == null) {
            localStorage.setItem(localstoragekeyname, "dark");
            return 'dark'
        }
        //@ts-ignore
        return localStorage.getItem(localstoragekeyname);
    },

    setTheme: (themename :'dark' | 'light') => {
        localStorage.setItem(localstoragekeyname, themename); 
    }
}
export default AppTheme;
