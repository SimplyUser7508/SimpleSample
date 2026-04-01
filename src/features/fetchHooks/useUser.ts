import { useEffect, useState } from "react";
import type { UserInterface } from "@entities/user/model/types";
import { useParams } from "react-router-dom";

export const useUser = () => {
    const [user, setUser] = useState<UserInterface>(undefined!);
    const [loading, setLoading] = useState<boolean>(true);
    const { id } = useParams();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);

                const res = await fetch('https://jsonplaceholder.typicode.com/users/' + id);
                const data: UserInterface = await res.json();
                const avatarUrl = `https://avatar.iran.liara.run/public/${id}`;
                const userWithAvatar = {
                    ...data,
                    avatarUrl
                };

                setUser(userWithAvatar);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    return { user, loading };
};
