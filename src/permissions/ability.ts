import {
    AbilityBuilder,
    createMongoAbility
} from "@casl/ability";

export function defineAbilityFor(user: any) {

    const { can, build } =
        new AbilityBuilder(createMongoAbility);

    if (user?.role === "admin") {

        can("manage", "all");

    }

    else if (user?.role === "user") {

        can("read", "Dashboard");

    }

    return build();
}